'use client'

import {
  ArrowUpRight,
  Award,
  ChevronRight,
  FilePlus2,
  Globe,
  Layers,
  LogOut,
  SlidersHorizontal,
  UserRound,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState, type CSSProperties, type ReactNode } from 'react'
import { useInstitute } from '@/features/certificates/institute-state'
import { BrandLogoMark } from './brand'
import styles from './admin-shell.module.css'

const links = [
  { label: 'Certificates', href: '/admin/dashboard', icon: Award },
  { label: 'Issue New', href: '/admin/certificates/new', icon: FilePlus2 },
  { label: 'Templates', href: '/admin/templates', icon: Layers },
  { label: 'Editor', href: '/admin/templates/editor', icon: SlidersHorizontal },
]

export function AdminShell({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const { certificates } = useInstitute()
  const verifiedCount = certificates.filter((c) => c.status === 'verified').length
  const countLabel = verifiedCount > 99 ? '99+' : String(verifiedCount)
  const [accountOpen, setAccountOpen] = useState(false)

  function signOut() {
    setAccountOpen(false)
    router.replace('/admin/login')
  }

  const active = pathname.startsWith('/admin/templates/editor')
    ? '/admin/templates/editor'
    : pathname.startsWith('/admin/templates')
      ? '/admin/templates'
      : pathname.startsWith('/admin/certificates/new')
        ? '/admin/certificates/new'
        : '/admin/dashboard'

  const activeIndex = Math.max(
    0,
    links.findIndex((link) => link.href === active)
  )
  const section =
    pathname.includes('/edit')
      ? 'Edit Certificate'
      : links[activeIndex]?.label ?? 'Certificates'
  const indicatorStyle = { '--active-index': activeIndex } as CSSProperties

  return (
    <div className={styles.shell}>
      <div className={styles.railHost}>
        <aside className={styles.rail}>
          <Link
            href="/admin/dashboard"
            aria-label="FSudoLab Institute admin"
            className="flex h-12 shrink-0 items-center gap-3 rounded-lg px-0.5"
          >
            <BrandLogoMark framed className="size-10 shrink-0" />
            <div className={styles.railLabel}>
              <span className="block font-heading text-lg font-semibold tracking-tight text-white">
                FSudoInstitute
              </span>
              <span className="block font-mono text-[10px] tracking-[0.16em] text-gold uppercase">
                Registry Admin
              </span>
            </div>
          </Link>

          <nav aria-label="Institute admin" className="flex flex-col gap-2">
            <p
              className={`${styles.railLabel} mb-1 px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-gold/80`}
            >
              Workspace
            </p>
            <div className={styles.railLinks} style={indicatorStyle}>
              {links.map(({ label, href, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={active === href ? 'page' : undefined}
                  title={label}
                  className={`${styles.navLink} flex h-11 shrink-0 items-center gap-3 overflow-hidden rounded-xl px-3 text-sm font-medium text-lavender/75 aria-[current=page]:text-white`}
                >
                  <Icon size={20} className="shrink-0" aria-hidden />
                  <span className={styles.railLabel}>{label}</span>
                  {href === '/admin/dashboard' ? (
                    <span className={styles.countBadge} aria-hidden>
                      {countLabel}
                    </span>
                  ) : (
                    <ChevronRight
                      size={16}
                      className={`${styles.railLabel} ${styles.navChevron} ml-auto shrink-0`}
                      aria-hidden
                    />
                  )}
                </Link>
              ))}
            </div>
          </nav>

          <div className="mt-auto flex flex-col gap-3">
            <Link
              href="/"
              title="Public Verification Portal"
              className={`${styles.navLink} flex h-11 shrink-0 items-center gap-3 overflow-hidden rounded-xl px-3 text-sm text-lavender/80`}
            >
              <Globe size={20} className="shrink-0" aria-hidden />
              <span className={styles.railLabel}>Public Portal</span>
              <ArrowUpRight
                size={15}
                className={`${styles.railLabel} ml-auto shrink-0`}
                aria-hidden
              />
            </Link>
            <div className="space-y-2 border-t border-white/10 pt-3">
              <div className="flex h-11 items-center gap-3 overflow-hidden px-1">
                <span
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-brand text-xs font-semibold text-white"
                  aria-hidden
                >
                  AD
                </span>
                <div className={styles.railLabel}>
                  <p className="text-sm font-semibold text-white">Program Lead</p>
                  <p className="text-xs text-lavender/65">admin@fsudolab.com</p>
                </div>
              </div>
              <button
                type="button"
                onClick={signOut}
                title="Sign out"
                className={`${styles.navLink} flex h-11 w-full items-center gap-3 overflow-hidden rounded-xl px-3 text-sm text-lavender/80`}
              >
                <LogOut size={20} className="shrink-0" aria-hidden />
                <span className={styles.railLabel}>Sign out</span>
              </button>
            </div>
          </div>
        </aside>
      </div>

      <div className={styles.stage}>
        <header className={`${styles.topbar} flex items-center justify-between gap-3`}>
          <div className="flex min-w-0 items-center gap-2 text-sm">
            <Link
              href="/admin/dashboard"
              aria-label="Dashboard"
              className="shrink-0 md:hidden"
            >
              <BrandLogoMark className="size-9" />
            </Link>
            <span className="hidden text-muted min-[420px]:inline">
              Institute Registry
            </span>
            <ChevronRight
              size={14}
              className="hidden shrink-0 text-muted min-[420px]:block"
              aria-hidden
            />
            <span
              key={section}
              className={`${styles.sectionLabel} truncate font-semibold text-ink`}
            >
              {section}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden rounded-full bg-lavender px-3 py-1 text-xs font-semibold text-brand sm:block">
              Sample data mockup
            </span>
            <span
              className="hidden size-9 place-items-center rounded-full bg-ink text-xs font-semibold text-white md:grid"
              aria-label="Program Lead"
            >
              AD
            </span>
          </div>
        </header>
        <main className={styles.main}>{children}</main>
      </div>

      <nav
        className={styles.mobileNav}
        style={indicatorStyle}
        aria-label="Institute admin mobile navigation"
      >
        {links.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={active === href ? 'page' : undefined}
            className={`${styles.navLink} flex min-h-12 min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[11px] font-medium text-lavender/80 aria-[current=page]:text-white`}
          >
            <span className="relative">
              <Icon size={19} aria-hidden />
              {href === '/admin/dashboard' && (
                <span className={styles.mobileCount}>{countLabel}</span>
              )}
            </span>
            <span className="truncate">{label}</span>
          </Link>
        ))}
        <button
          type="button"
          aria-expanded={accountOpen}
          aria-controls="mobile-account"
          onClick={() => setAccountOpen((open) => !open)}
          className={`${styles.navLink} flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[11px] font-medium text-lavender/80`}
        >
          <UserRound size={19} aria-hidden />
          <span>Account</span>
        </button>
        {accountOpen && (
          <div
            id="mobile-account"
            className="absolute inset-x-2 bottom-full mb-2 space-y-3 rounded-2xl border border-white/10 bg-ink p-4 shadow-xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 pb-3">
              <span className="grid size-10 place-items-center rounded-full bg-brand text-xs font-semibold text-white">
                AD
              </span>
              <div>
                <p className="font-semibold text-white">Program Lead</p>
                <p className="text-xs text-lavender/65">admin@fsudolab.com</p>
              </div>
            </div>
            <Link
              href="/"
              onClick={() => setAccountOpen(false)}
              className="flex min-h-10 items-center gap-3 rounded-lg px-2 text-sm text-lavender"
            >
              <Globe size={18} aria-hidden />
              Public Portal
              <ArrowUpRight size={16} className="ml-auto" aria-hidden />
            </Link>
            <button
              type="button"
              onClick={signOut}
              className="flex min-h-10 w-full items-center gap-3 rounded-lg px-2 text-sm text-lavender"
            >
              <LogOut size={18} aria-hidden />
              Sign out
            </button>
          </div>
        )}
      </nav>
    </div>
  )
}
