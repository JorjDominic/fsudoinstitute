'use client'

import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  GripHorizontal,
  ImagePlus,
  Move,
  RotateCcw,
  Save,
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { AdminPageHeader } from '@/components/ui/admin-page-header'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { CertificateCanvas } from '@/features/certificates/certificate-canvas'
import { useInstitute } from '@/features/certificates/institute-state'
import {
  createDefaultFields,
  INITIAL_CERTIFICATES,
} from '@/features/certificates/sample-data'
import type {
  CertificateTemplate,
  TemplateFieldConfig,
  TemplateFieldKey,
  TextAlign,
} from '@/features/certificates/types'

const SAMPLE_CERT = INITIAL_CERTIFICATES[0]

const FIELD_ORDER: TemplateFieldKey[] = [
  'internName',
  'program',
  'hours',
  'dates',
  'signatory',
  'certificateId',
  'qrCode',
]

export function TemplateEditor() {
  const router = useRouter()
  const { templates, activeTemplate, createTemplateVersion } = useInstitute()

  const nextVersionLabel = `v${templates.length + 1}.0`

  const [name, setName] = useState(`Institute Template ${nextVersionLabel}`)
  const [description, setDescription] = useState(
    'Custom positioned certificate layout.'
  )
  const [backgroundImage, setBackgroundImage] = useState<string | null>(
    activeTemplate.backgroundImage
  )
  const [frameStyle, setFrameStyle] = useState<'production' | 'classic' | 'minimal'>(
    activeTemplate.frameStyle
  )
  const [fields, setFields] = useState<
    Record<TemplateFieldKey, TemplateFieldConfig>
  >(() => structuredClone(activeTemplate.fields))
  const [selectedKey, setSelectedKey] = useState<TemplateFieldKey>('internName')
  const [previewMode, setPreviewMode] = useState(false)
  const [setActiveOnSave, setSetActiveOnSave] = useState(true)
  const [uploadError, setUploadError] = useState('')

  const stageRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const dragStateRef = useRef<{
    key: TemplateFieldKey
    offsetX: number
    offsetY: number
  } | null>(null)

  const selectedField = fields[selectedKey]

  const draftTemplate: CertificateTemplate = {
    id: 'draft-preview',
    version: nextVersionLabel,
    name,
    description,
    createdAt: new Date().toISOString().slice(0, 10),
    isActive: false,
    backgroundImage,
    frameStyle,
    fields,
  }

  function updateField(
    key: TemplateFieldKey,
    patch: Partial<TemplateFieldConfig>
  ) {
    setFields((prev) => ({
      ...prev,
      [key]: { ...prev[key], ...patch },
    }))
  }

  function handleImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setUploadError('Please upload a PNG, JPG, WebP, or SVG image.')
      return
    }
    setUploadError('')
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setBackgroundImage(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  function handlePointerDown(
    key: TemplateFieldKey,
    event: PointerEvent<HTMLDivElement>
  ) {
    if (previewMode) return
    const stage = stageRef.current
    if (!stage) return

    event.preventDefault()
    event.stopPropagation()
    event.currentTarget.setPointerCapture(event.pointerId)
    setSelectedKey(key)

    const rect = stage.getBoundingClientRect()
    const pointerX = ((event.clientX - rect.left) / rect.width) * 100
    const pointerY = ((event.clientY - rect.top) / rect.height) * 100
    const field = fields[key]

    dragStateRef.current = {
      key,
      offsetX: pointerX - field.x,
      offsetY: pointerY - field.y,
    }
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragStateRef.current
    const stage = stageRef.current
    if (!drag || !stage) return

    const rect = stage.getBoundingClientRect()
    const rawX = ((event.clientX - rect.left) / rect.width) * 100 - drag.offsetX
    const rawY = ((event.clientY - rect.top) / rect.height) * 100 - drag.offsetY

    const clampedX = Math.round(Math.min(95, Math.max(5, rawX)) * 2) / 2
    const clampedY = Math.round(Math.min(94, Math.max(6, rawY)) * 2) / 2

    updateField(drag.key, { x: clampedX, y: clampedY })
  }

  useEffect(() => {
    const clearDrag = () => {
      dragStateRef.current = null
    }
    window.addEventListener('blur', clearDrag)
    return () => window.removeEventListener('blur', clearDrag)
  }, [])

  function handleFieldKeyDown(
    key: TemplateFieldKey,
    event: KeyboardEvent<HTMLDivElement>
  ) {
    if (previewMode) return
    const step = event.shiftKey ? 2 : 0.5
    const field = fields[key]
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      updateField(key, { x: Math.max(5, field.x - step) })
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      updateField(key, { x: Math.min(95, field.x + step) })
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      updateField(key, { y: Math.max(6, field.y - step) })
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      updateField(key, { y: Math.min(94, field.y + step) })
    }
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (dragStateRef.current) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId)
      } catch {
        // Ignore if pointer capture already released
      }
      dragStateRef.current = null
    }
  }

  function handleSaveVersion() {
    createTemplateVersion({
      name,
      description,
      backgroundImage,
      frameStyle,
      fields,
      setActive: setActiveOnSave,
    })
    router.push('/admin/templates')
  }

  return (
    <div className="admin-page-motion space-y-6">
      <Link href="/admin/templates" className="back-link">
        <ArrowLeft size={16} aria-hidden /> Back to templates
      </Link>

      <AdminPageHeader
        title="Template"
        accent="Editor."
        description="Upload a blank certificate background, drag text fields and the QR code into place, preview the result, and save as a new version."
        action={
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="secondary"
              onClick={() => setPreviewMode((mode) => !mode)}
            >
              {previewMode ? (
                <>
                  <Move size={16} aria-hidden /> Edit Layout
                </>
              ) : (
                <>
                  <Eye size={16} aria-hidden /> Preview
                </>
              )}
            </Button>
            <Button onClick={handleSaveVersion}>
              <Save size={16} aria-hidden /> Save as {nextVersionLabel}
            </Button>
          </div>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] xl:items-start">
        {/* Left: Interactive Drag-and-Drop Canvas */}
        <div className="space-y-4">
          <Card className="p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={previewMode ? 'green' : 'violet'}>
                  {previewMode ? 'Clean Preview Mode' : 'Drag & Drop Edit Mode'}
                </Badge>
                {!previewMode && (
                  <span className="text-xs text-muted">
                    Drag any field or QR code on the certificate canvas
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="sr-only"
                />
                <Button
                  variant="secondary"
                  onClick={() => fileInputRef.current?.click()}
                  className="!min-h-9 !px-3.5 text-xs"
                >
                  <ImagePlus size={14} aria-hidden /> Upload Blank Image
                </Button>
                {backgroundImage && (
                  <Button
                    variant="secondary"
                    onClick={() => setBackgroundImage(null)}
                    className="!min-h-9 !px-3.5 text-xs"
                  >
                    <RotateCcw size={14} aria-hidden /> Use Neutral Frame
                  </Button>
                )}
              </div>
            </div>

            {uploadError && (
              <p role="alert" className="mb-3 text-xs text-error">
                {uploadError}
              </p>
            )}

            {/* Canvas Stage */}
            <div ref={stageRef} className="relative touch-none">
              <CertificateCanvas
                certificate={SAMPLE_CERT}
                template={draftTemplate}
                interactiveOverlay={
                  previewMode
                    ? undefined
                    : (field, content) => {
                        const isSelected = selectedKey === field.key
                        const translateX =
                          field.align === 'left'
                            ? '0%'
                            : field.align === 'right'
                              ? '-100%'
                              : '-50%'
                        const posStyle: CSSProperties = {
                          left: `${field.x}%`,
                          top: `${field.y}%`,
                          transform: `translate(${translateX}, -50%)`,
                          textAlign: field.align,
                          color: field.color,
                        }

                        return (
                          <div
                            role="button"
                            tabIndex={0}
                            aria-label={`Drag ${field.label}`}
                            style={posStyle}
                            onPointerDown={(e) => handlePointerDown(field.key, e)}
                            onPointerMove={handlePointerMove}
                            onPointerUp={handlePointerUp}
                            onPointerCancel={handlePointerUp}
                            onKeyDown={(e) => handleFieldKeyDown(field.key, e)}
                            onClick={() => setSelectedKey(field.key)}
                            className={`group absolute max-w-[88%] cursor-grab rounded-md px-1.5 py-0.5 active:cursor-grabbing ${
                              isSelected
                                ? 'z-20 bg-brand/8 outline-2 outline-dashed outline-brand'
                                : 'z-10 outline-1 outline-dashed outline-transparent hover:bg-lavender/60 hover:outline-brand/60'
                            }`}
                          >
                            <span
                              className={`pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 items-center gap-1 rounded bg-ink px-1.5 py-0.5 text-[10px] font-semibold whitespace-nowrap text-white shadow-xs ${
                                isSelected
                                  ? 'inline-flex'
                                  : 'hidden group-hover:inline-flex'
                              }`}
                            >
                              <GripHorizontal size={10} aria-hidden />
                              {field.label} ({field.x}%, {field.y}%)
                            </span>
                            {content}
                          </div>
                        )
                      }
                }
              />
            </div>

            {/* Quick Field Selector Pills */}
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
              <span className="text-xs font-semibold text-muted">Fields:</span>
              {FIELD_ORDER.map((key) => {
                const field = fields[key]
                const isSelected = selectedKey === key
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedKey(key)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'border-brand bg-brand text-white'
                        : field.visible
                          ? 'border-line bg-white text-plum hover:border-lilac hover:text-brand'
                          : 'border-dashed border-line bg-canvas text-muted opacity-65'
                    }`}
                  >
                    {!field.visible && <EyeOff size={11} aria-hidden />}
                    {field.label}
                  </button>
                )
              })}
              <button
                type="button"
                onClick={() => setFields(createDefaultFields())}
                className="ml-auto text-xs font-semibold text-muted hover:text-brand"
              >
                Reset positions
              </button>
            </div>
          </Card>
        </div>

        {/* Right: Field Inspector & Save Version Panel */}
        <div className="space-y-5">
          {/* Selected Field Controls */}
          <Card className="p-5">
            <div className="mb-4 flex items-center justify-between gap-2 border-b border-line pb-3">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-brand uppercase">
                  Selected Element
                </p>
                <h2 className="text-lg">{selectedField.label}</h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  updateField(selectedKey, { visible: !selectedField.visible })
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                  selectedField.visible
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-line bg-canvas text-muted'
                }`}
              >
                {selectedField.visible ? (
                  <>
                    <Eye size={13} aria-hidden /> Visible
                  </>
                ) : (
                  <>
                    <EyeOff size={13} aria-hidden /> Hidden
                  </>
                )}
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="field-x"
                    className="mb-1.5 block text-xs font-semibold text-muted"
                  >
                    Horizontal X ({selectedField.x}%)
                  </label>
                  <input
                    id="field-x"
                    type="range"
                    min={5}
                    max={95}
                    step={0.5}
                    value={selectedField.x}
                    onChange={(e) =>
                      updateField(selectedKey, { x: Number(e.target.value) })
                    }
                    className="w-full accent-brand"
                  />
                </div>
                <div>
                  <label
                    htmlFor="field-y"
                    className="mb-1.5 block text-xs font-semibold text-muted"
                  >
                    Vertical Y ({selectedField.y}%)
                  </label>
                  <input
                    id="field-y"
                    type="range"
                    min={6}
                    max={94}
                    step={0.5}
                    value={selectedField.y}
                    onChange={(e) =>
                      updateField(selectedKey, { y: Number(e.target.value) })
                    }
                    className="w-full accent-brand"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-muted">
                  Quick align
                </span>
                <button
                  type="button"
                  onClick={() => updateField(selectedKey, { x: 50 })}
                  className="rounded-lg border border-line bg-canvas px-2.5 py-1 text-xs font-semibold text-plum hover:border-lilac hover:text-brand"
                >
                  Center Horizontally (50%)
                </button>
              </div>

              <div>
                <label
                  htmlFor="field-size"
                  className="mb-1.5 block text-xs font-semibold text-muted"
                >
                  {selectedKey === 'qrCode' ? 'QR Box Size' : 'Font Size'} (
                  {selectedField.size.toFixed(1)})
                </label>
                <input
                  id="field-size"
                  type="range"
                  min={selectedKey === 'qrCode' ? 6 : 1}
                  max={selectedKey === 'qrCode' ? 18 : 6}
                  step={0.1}
                  value={selectedField.size}
                  onChange={(e) =>
                    updateField(selectedKey, { size: Number(e.target.value) })
                  }
                  className="w-full accent-brand"
                />
              </div>

              {selectedKey !== 'qrCode' && (
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <p className="mb-1.5 text-xs font-semibold text-muted">
                      Text alignment
                    </p>
                    <div className="inline-flex rounded-xl border border-line bg-canvas p-1">
                      {(
                        [
                          { value: 'left', icon: AlignLeft },
                          { value: 'center', icon: AlignCenter },
                          { value: 'right', icon: AlignRight },
                        ] as { value: TextAlign; icon: typeof AlignLeft }[]
                      ).map(({ value, icon: Icon }) => (
                        <button
                          key={value}
                          type="button"
                          aria-label={`Align ${value}`}
                          onClick={() => updateField(selectedKey, { align: value })}
                          className={`grid size-8 place-items-center rounded-lg transition-colors ${
                            selectedField.align === value
                              ? 'bg-brand text-white'
                              : 'text-muted hover:text-ink'
                          }`}
                        >
                          <Icon size={15} aria-hidden />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="field-color"
                      className="mb-1.5 block text-xs font-semibold text-muted"
                    >
                      Text color
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        id="field-color"
                        type="color"
                        value={selectedField.color}
                        onChange={(e) =>
                          updateField(selectedKey, { color: e.target.value })
                        }
                        className="h-9 w-11 cursor-pointer rounded-lg border border-line bg-white p-0.5"
                      />
                      <span className="font-mono text-xs text-muted">
                        {selectedField.color}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Save as New Version Card */}
          <Card className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg">Version Details</h2>
              <Badge tone="violet">New {nextVersionLabel}</Badge>
            </div>

            <div className="space-y-4">
              {!backgroundImage && (
                <div>
                  <p className="mb-1.5 text-xs font-semibold text-muted">
                    Built-in certificate frame style
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {(['production', 'minimal', 'classic'] as const).map(
                      (styleOption) => (
                        <button
                          key={styleOption}
                          type="button"
                          onClick={() => setFrameStyle(styleOption)}
                          className={`rounded-xl border px-3 py-2 text-xs font-semibold capitalize transition-colors ${
                            frameStyle === styleOption
                              ? 'border-brand bg-lavender text-brand'
                              : 'border-line bg-white text-plum hover:border-lilac'
                          }`}
                        >
                          {styleOption}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}

              <Input
                id="tpl-name"
                label="Version name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. 2026 Q4 Cohort Edition"
              />

              <Input
                id="tpl-desc"
                label="Release notes"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief note on layout changes"
              />

              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-plum">
                <input
                  type="checkbox"
                  checked={setActiveOnSave}
                  onChange={(e) => setSetActiveOnSave(e.target.checked)}
                  className="size-4 rounded accent-brand"
                />
                <span>Mark {nextVersionLabel} as active template on save</span>
              </label>

              <Button
                onClick={handleSaveVersion}
                className="w-full !rounded-xl"
              >
                <Check size={16} aria-hidden /> Save as New Version (
                {nextVersionLabel})
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
