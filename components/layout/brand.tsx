import Image from 'next/image'
import Link from 'next/link'

export function BrandLogoMark({
  className = 'size-10',
  framed = false,
}: {
  className?: string
  framed?: boolean
}) {
  return (
    <span
      className={`inline-grid shrink-0 place-items-center overflow-hidden rounded-xl ${
        framed ? 'bg-white p-1 shadow-xs ring-1 ring-line/80' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <Image
        src="/icon.png"
        alt=""
        width={64}
        height={64}
        unoptimized
        className="size-full object-contain"
      />
    </span>
  )
}

export function Brand({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="FSudoInstitute home"
      className={`inline-flex shrink-0 items-center gap-1.5 font-heading text-lg font-semibold tracking-tight transition-colors max-[380px]:text-base sm:text-xl ${
        inverted ? 'text-[#f4effa]' : 'text-ink'
      }`}
    >
      <span className="-ml-2 inline-flex size-12 shrink-0 items-center justify-center max-[380px]:ml-0 max-[380px]:size-10 sm:size-14">
        <Image
          src="/icon.png"
          alt=""
          width={60}
          height={60}
          unoptimized
          className="size-full scale-[1.12] object-contain"
        />
      </span>
      <span className="inline-flex items-baseline">
        <span>FSudo</span>
        <span className={inverted ? 'text-lilac' : 'text-brand'}>Institute</span>
      </span>
    </Link>
  )
}
