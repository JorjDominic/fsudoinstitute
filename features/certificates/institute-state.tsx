'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import { INITIAL_CERTIFICATES, INITIAL_TEMPLATES } from './sample-data'
import type {
  CertificateRecord,
  CertificateTemplate,
  TemplateFieldConfig,
  TemplateFieldKey,
} from './types'

const STORAGE_KEY = 'fsudo-institute-demo-v3'

interface StoredState {
  certificates: CertificateRecord[]
  templates: CertificateTemplate[]
}

const DEFAULT_STATE: StoredState = {
  certificates: INITIAL_CERTIFICATES,
  templates: INITIAL_TEMPLATES,
}

let cachedRaw: string | null = null
let cachedSnapshot: StoredState = DEFAULT_STATE
const listeners = new Set<() => void>()

function emitChange() {
  for (const listener of listeners) {
    listener()
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) emitChange()
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', onStorage)
  }
  return () => {
    listeners.delete(listener)
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', onStorage)
    }
  }
}

function getServerSnapshot(): StoredState {
  return DEFAULT_STATE
}

function getClientSnapshot(): StoredState {
  if (typeof window === 'undefined') return DEFAULT_STATE
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      cachedRaw = null
      cachedSnapshot = DEFAULT_STATE
      return cachedSnapshot
    }
    if (raw === cachedRaw) return cachedSnapshot
    const parsed = JSON.parse(raw) as Partial<StoredState>
    cachedRaw = raw
    cachedSnapshot = {
      certificates:
        Array.isArray(parsed.certificates) && parsed.certificates.length > 0
          ? parsed.certificates
          : INITIAL_CERTIFICATES,
      templates:
        Array.isArray(parsed.templates) && parsed.templates.length > 0
          ? parsed.templates
          : INITIAL_TEMPLATES,
    }
    return cachedSnapshot
  } catch {
    return DEFAULT_STATE
  }
}

function writeState(updater: (prev: StoredState) => StoredState) {
  const next = updater(getClientSnapshot())
  const serialized = JSON.stringify(next)
  cachedRaw = serialized
  cachedSnapshot = next
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized)
  } catch {
    // Ignore storage quota errors if a large image is uploaded
  }
  emitChange()
}

interface InstituteContextValue {
  certificates: CertificateRecord[]
  templates: CertificateTemplate[]
  activeTemplate: CertificateTemplate
  getCertificateById: (id: string) => CertificateRecord | undefined
  getTemplateById: (id: string) => CertificateTemplate
  createCertificate: (record: CertificateRecord) => void
  updateCertificate: (id: string, patch: Partial<CertificateRecord>) => void
  revokeCertificate: (id: string, reason: string) => void
  restoreCertificate: (id: string) => void
  setActiveTemplate: (templateId: string) => void
  createTemplateVersion: (input: {
    name: string
    description: string
    backgroundImage: string | null
    frameStyle: 'production' | 'classic' | 'minimal'
    fields: Record<TemplateFieldKey, TemplateFieldConfig>
    setActive: boolean
  }) => CertificateTemplate
  resetDemoData: () => void
}

const InstituteContext = createContext<InstituteContextValue | null>(null)

export function InstituteProvider({ children }: { children: ReactNode }) {
  const { certificates, templates } = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  )

  const activeTemplate = useMemo(
    () => templates.find((t) => t.isActive) ?? templates[templates.length - 1],
    [templates]
  )

  const getCertificateById = useCallback(
    (id: string) => {
      const normalized = id.trim().toUpperCase()
      return certificates.find((c) => c.id.toUpperCase() === normalized)
    },
    [certificates]
  )

  const getTemplateById = useCallback(
    (id: string) => {
      return templates.find((t) => t.id === id) ?? activeTemplate
    },
    [templates, activeTemplate]
  )

  const createCertificate = useCallback((record: CertificateRecord) => {
    writeState((prev) => ({
      ...prev,
      certificates: [record, ...prev.certificates],
    }))
  }, [])

  const updateCertificate = useCallback(
    (id: string, patch: Partial<CertificateRecord>) => {
      writeState((prev) => ({
        ...prev,
        certificates: prev.certificates.map((item) =>
          item.id === id ? { ...item, ...patch } : item
        ),
      }))
    },
    []
  )

  const revokeCertificate = useCallback((id: string, reason: string) => {
    const today = new Date().toISOString().slice(0, 10)
    writeState((prev) => ({
      ...prev,
      certificates: prev.certificates.map((item) =>
        item.id === id
          ? {
              ...item,
              status: 'revoked',
              revokedAt: today,
              revokedReason:
                reason.trim() || 'Revoked by FSudoLab Institute administrator.',
            }
          : item
      ),
    }))
  }, [])

  const restoreCertificate = useCallback((id: string) => {
    writeState((prev) => ({
      ...prev,
      certificates: prev.certificates.map((item) =>
        item.id === id
          ? {
              ...item,
              status: 'verified',
              revokedAt: undefined,
              revokedReason: undefined,
            }
          : item
      ),
    }))
  }, [])

  const setActiveTemplate = useCallback((templateId: string) => {
    writeState((prev) => ({
      ...prev,
      templates: prev.templates.map((tpl) => ({
        ...tpl,
        isActive: tpl.id === templateId,
      })),
    }))
  }, [])

  const createTemplateVersion = useCallback(
    (input: {
      name: string
      description: string
      backgroundImage: string | null
      frameStyle: 'production' | 'classic' | 'minimal'
      fields: Record<TemplateFieldKey, TemplateFieldConfig>
      setActive: boolean
    }) => {
      const current = getClientSnapshot()
      const nextMajor = current.templates.length + 1
      const version = `v${nextMajor}.0`
      const newTemplate: CertificateTemplate = {
        id: `tpl-v${nextMajor}-${Date.now().toString(36)}`,
        version,
        name: input.name.trim() || `Template ${version}`,
        description:
          input.description.trim() ||
          `Custom certificate layout saved as ${version}.`,
        createdAt: new Date().toISOString().slice(0, 10),
        isActive: input.setActive,
        backgroundImage: input.backgroundImage,
        frameStyle: input.frameStyle,
        fields: input.fields,
      }

      writeState((prev) => {
        const updated = input.setActive
          ? prev.templates.map((tpl) => ({ ...tpl, isActive: false }))
          : prev.templates
        return {
          ...prev,
          templates: [...updated, newTemplate],
        }
      })

      return newTemplate
    },
    []
  )

  const resetDemoData = useCallback(() => {
    cachedRaw = null
    cachedSnapshot = DEFAULT_STATE
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore
    }
    emitChange()
  }, [])

  const value = useMemo<InstituteContextValue>(
    () => ({
      certificates,
      templates,
      activeTemplate,
      getCertificateById,
      getTemplateById,
      createCertificate,
      updateCertificate,
      revokeCertificate,
      restoreCertificate,
      setActiveTemplate,
      createTemplateVersion,
      resetDemoData,
    }),
    [
      certificates,
      templates,
      activeTemplate,
      getCertificateById,
      getTemplateById,
      createCertificate,
      updateCertificate,
      revokeCertificate,
      restoreCertificate,
      setActiveTemplate,
      createTemplateVersion,
      resetDemoData,
    ]
  )

  return (
    <InstituteContext.Provider value={value}>
      {children}
    </InstituteContext.Provider>
  )
}

export function useInstitute() {
  const context = useContext(InstituteContext)
  if (!context) {
    throw new Error('useInstitute must be used within an InstituteProvider')
  }
  return context
}
