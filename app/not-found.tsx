import Link from 'next/link'
import { BrandLogoMark } from '@/components/layout/brand'
import { buttonStyles } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-6 bg-canvas px-6 text-center">
      <BrandLogoMark framed className="size-16" />
      <div className="space-y-2">
        <p className="font-mono text-xs font-semibold tracking-[0.2em] text-muted uppercase">
          Error 404
        </p>
        <h1 className="text-3xl sm:text-4xl">
          Page <span className="text-brand">not found.</span>
        </h1>
        <p className="max-w-md text-sm text-plum">
          The page you requested could not be found in the FSudoInstitute
          registry.
        </p>
      </div>
      <Link href="/" className={buttonStyles()}>
        Return to search
      </Link>
    </main>
  )
}
