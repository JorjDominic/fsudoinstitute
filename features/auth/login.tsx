'use client'

import { ArrowLeft, ArrowRight, Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { BrandLogoMark } from '@/components/layout/brand'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('admin@fsudolab.com')
  const [password, setPassword] = useState('demo1234')
  const [error, setError] = useState('')
  const [visible, setVisible] = useState(false)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (
      email.trim().toLowerCase() !== 'admin@fsudolab.com' ||
      password !== 'demo1234'
    ) {
      setError('Use the demo email and password shown below.')
      return
    }
    setError('')
    router.push('/admin/dashboard')
  }

  return (
    <main className="min-h-dvh bg-canvas lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <section className="flex min-h-dvh flex-col px-5 py-6 sm:px-12 lg:px-16 lg:py-8">
        <Link
          href="/"
          className="flex w-fit items-center gap-2.5 font-heading text-xl font-semibold tracking-tight text-ink"
        >
          <BrandLogoMark className="size-10" />
          <span>
            FSudo<span className="text-brand">Institute</span>
          </span>
        </Link>

        <div className="careers-enter mx-auto my-auto w-full max-w-sm py-8 sm:py-12">
          <div className="mb-8 border-b border-ink/10 pb-6">
            <p className="mb-2.5 font-mono text-xs font-semibold tracking-[0.18em] text-muted uppercase">
              Admin Workspace
            </p>
            <h1 className="text-4xl tracking-[-0.04em]">
              Welcome <span className="text-brand">back.</span>
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-plum">
              Sign in to issue OJT completion certificates, manage revocations,
              and version templates.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <Input
              id="email"
              name="email"
              label="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@fsudolab.com"
              autoComplete="username"
              required
            />
            <div className="relative">
              <Input
                id="password"
                name="password"
                label="Password"
                type={visible ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                className="pr-12"
                required
              />
              <button
                type="button"
                onClick={() => setVisible((v) => !v)}
                aria-label={visible ? 'Hide password' : 'Show password'}
                className="absolute right-2 bottom-1 grid size-10 place-items-center rounded-lg text-muted hover:text-brand"
              >
                {visible ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 p-3 text-sm text-error"
              >
                {error}
              </p>
            )}

            <Button type="submit" className="w-full !min-h-12">
              <span>Sign in</span>
              <ArrowRight size={17} aria-hidden />
            </Button>
          </form>

          <div className="mt-7 border-t border-ink/10 pt-5 text-sm">
            <p className="font-mono text-xs font-semibold tracking-wider text-muted uppercase">
              Demo credentials (pre-filled)
            </p>
            <dl className="mt-2.5 space-y-1.5 text-plum">
              <div className="flex flex-wrap justify-between gap-2">
                <dt className="text-muted">Email</dt>
                <dd className="font-mono text-xs font-semibold text-ink">
                  admin@fsudolab.com
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted">Password</dt>
                <dd className="font-mono text-xs font-semibold text-ink">
                  demo1234
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <Link className="back-link w-fit" href="/">
          <ArrowLeft size={16} aria-hidden /> Back to certificate search
        </Link>
      </section>

      {/* Dark Gradient Brand Panel */}
      <section className="bg-ink-gradient relative hidden flex-col justify-between overflow-hidden p-12 text-[#f4effa] lg:flex">
        <div className="relative flex items-center justify-between border-b border-white/15 pb-4 font-mono text-[11px] tracking-[0.2em] text-lilac uppercase">
          <span>FSUDOLAB · REGISTRY ADMIN</span>
          <span>INTERNAL WORKSPACE</span>
        </div>

        <div className="careers-enter-scale relative my-auto max-w-md">
          <p className="mb-4 inline-flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.22em] text-[#e8bc7c] uppercase">
            <span className="h-px w-8 bg-[#e8bc7c]/65" aria-hidden />
            Archival Standards
          </p>
          <h2 className="text-4xl leading-[1.06] tracking-[-0.035em] !text-[#f4effa]">
            Formal records for every{' '}
            <span className="text-[#c7b3fa]">OJT cohort.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#f4effa]/78">
            Issue certificates with live preview, preserve older template
            versions automatically, and keep public verification accurate.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-white/12 pt-6">
            <div>
              <dt className="font-mono text-[11px] tracking-[0.18em] text-[#f4effa]/55 uppercase">
                Templates
              </dt>
              <dd className="mt-1 font-heading text-base font-semibold text-[#f4effa]">
                Immutable Versions
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-[0.18em] text-[#f4effa]/55 uppercase">
                Certificate IDs
              </dt>
              <dd className="mt-1 font-heading text-base font-semibold text-[#f4effa]">
                Randomly Generated
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative border-t border-white/15 pt-4 font-mono text-[11px] tracking-[0.16em] text-lavender/65 uppercase">
          FSudoLab · Studio for Digital Innovation
        </div>
      </section>
    </main>
  )
}
