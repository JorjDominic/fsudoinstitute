'use client'

import type { CSSProperties } from 'react'
import {
  formatDateRange,
  formatDisplayDate,
  formatNaturalDateRange,
} from './sample-data'
import type {
  CertificateRecord,
  CertificateTemplate,
  TemplateFieldConfig,
  TemplateFieldKey,
} from './types'

function QrPlaceholderSvg({
  className,
  specimen = false,
}: {
  className?: string
  specimen?: boolean
}) {
  if (specimen) {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        role="img"
        aria-label="Sample dummy QR placeholder"
      >
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="4"
          fill="#f4effa"
          stroke="#9b8bb8"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        <line x1="6" y1="6" x2="58" y2="58" stroke="#c7b3fa" strokeWidth="1.5" />
        <line x1="58" y1="6" x2="6" y2="58" stroke="#c7b3fa" strokeWidth="1.5" />
        <rect x="10" y="21" width="44" height="22" rx="3" fill="#ffffff" />
        <text
          x="32"
          y="31"
          textAnchor="middle"
          fill="#4a4459"
          fontSize="7.5"
          fontWeight="700"
          fontFamily="ui-monospace, monospace"
        >
          SAMPLE
        </text>
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fill="#7136d0"
          fontSize="7"
          fontWeight="700"
          fontFamily="ui-monospace, monospace"
        >
          QR
        </text>
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role="img"
      aria-label="Verification QR code"
    >
      <rect width="64" height="64" rx="4" fill="#ffffff" />
      <rect
        x="4"
        y="4"
        width="18"
        height="18"
        rx="2"
        stroke="#0b0912"
        strokeWidth="3.5"
      />
      <rect x="9.5" y="9.5" width="7" height="7" fill="#0b0912" />
      <rect
        x="42"
        y="4"
        width="18"
        height="18"
        rx="2"
        stroke="#0b0912"
        strokeWidth="3.5"
      />
      <rect x="47.5" y="9.5" width="7" height="7" fill="#0b0912" />
      <rect
        x="4"
        y="42"
        width="18"
        height="18"
        rx="2"
        stroke="#0b0912"
        strokeWidth="3.5"
      />
      <rect x="9.5" y="47.5" width="7" height="7" fill="#0b0912" />
      <path
        d="M27 7h5v5h-5V7zm9 4h4v5h-4v-5zm-9 9h5v4h-5v-4zm9 5h5v5h-5v-5zm-18 3h5v5h-5v-5zm9 4h5v5h-5v-5zm18-4h5v5h-5v-5zm-9 9h5v5h-5v-5zm9 4h5v5h-5v-5zm-18 5h5v5h-5v-5zm10 4h4v6h-4v-6zm9-2h6v4h-6v-4zm-28-23h4v5h-4v-5zm39 5h4v6h-4v-6zm-4 14h6v5h-6v-5z"
        fill="#0b0912"
      />
      <rect x="28.5" y="28.5" width="7" height="7" rx="1.5" fill="#7136d0" />
    </svg>
  )
}

function VerifiedCredentialSeal({
  className,
  specimen = false,
}: {
  className?: string
  specimen?: boolean
}) {
  if (specimen) {
    return (
      <svg
        viewBox="0 0 100 100"
        className={className}
        aria-label="Sample seal placeholder"
      >
        <circle
          cx="50"
          cy="50"
          r="44"
          fill="#f4effa"
          stroke="#9b8bb8"
          strokeWidth="2.2"
          strokeDasharray="6 4"
        />
        <circle
          cx="50"
          cy="50"
          r="34"
          fill="#ffffff"
          stroke="#c7b3fa"
          strokeWidth="1.2"
        />
        <text
          x="50"
          y="47"
          textAnchor="middle"
          fill="#4a4459"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.2"
          fontFamily="ui-monospace, monospace"
        >
          SAMPLE
        </text>
        <text
          x="50"
          y="59"
          textAnchor="middle"
          fill="#7136d0"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="1"
          fontFamily="ui-monospace, monospace"
        >
          SEAL
        </text>
      </svg>
    )
  }

  const scallops = 16
  const outerR = 47
  const innerR = 42.5
  const points: string[] = []
  for (let i = 0; i < scallops * 2; i += 1) {
    const angle = (i * Math.PI) / scallops - Math.PI / 2
    const r = i % 2 === 0 ? outerR : innerR
    const cx = 50 + r * Math.cos(angle)
    const cy = 50 + r * Math.sin(angle)
    points.push(`${i === 0 ? 'M' : 'L'}${cx.toFixed(2)},${cy.toFixed(2)}`)
  }
  const scallopPath = `${points.join(' ')} Z`

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-label="FSudoLab Verified Credential Seal"
    >
      <defs>
        <linearGradient id="seal-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d9c6fa" />
          <stop offset="50%" stopColor="#efe8fc" />
          <stop offset="100%" stopColor="#c5a6f7" />
        </linearGradient>
        <path id="seal-top-arc" d="M 19,50 A 31,31 0 1,1 81,50" />
        <path id="seal-bottom-arc" d="M 16,52 A 34,34 0 0,0 84,52" />
      </defs>
      <path
        d={scallopPath}
        fill="url(#seal-grad)"
        stroke="#8d66cf"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle
        cx="50"
        cy="50"
        r="37"
        fill="#f6f1fd"
        stroke="#9b78d6"
        strokeWidth="1"
      />
      <circle
        cx="50"
        cy="50"
        r="21"
        fill="#ffffff"
        stroke="#b89ce8"
        strokeWidth="0.9"
      />
      <text
        fill="#24153d"
        fontSize="7.4"
        fontWeight="700"
        letterSpacing="1.6"
        fontFamily="system-ui, sans-serif"
      >
        <textPath href="#seal-top-arc" startOffset="50%" textAnchor="middle">
          FSUDOLAB
        </textPath>
      </text>
      <text
        fill="#24153d"
        fontSize="6.1"
        fontWeight="700"
        letterSpacing="1.15"
        fontFamily="system-ui, sans-serif"
      >
        <textPath href="#seal-bottom-arc" startOffset="50%" textAnchor="middle">
          VERIFIED CREDENTIAL
        </textPath>
      </text>
      <path
        d="M17 47.5 L18 50 L20.5 51 L18 52 L17 54.5 L16 52 L13.5 51 L16 50 Z"
        fill="#7136d0"
      />
      <path
        d="M83 47.5 L84 50 L86.5 51 L84 52 L83 54.5 L82 52 L79.5 51 L82 50 Z"
        fill="#7136d0"
      />
      <image
        href="/icon.png"
        x="34"
        y="34"
        width="32"
        height="32"
        preserveAspectRatio="xMidYMid meet"
      />
    </svg>
  )
}

export interface CertificateCanvasProps {
  certificate: Pick<
    CertificateRecord,
    | 'id'
    | 'internName'
    | 'program'
    | 'hours'
    | 'startDate'
    | 'endDate'
    | 'issuedDate'
    | 'signatoryName'
    | 'signatoryTitle'
    | 'status'
  >
  template: CertificateTemplate
  className?: string
  /** Renders a large diagonal SAMPLE watermark and dummy QR, seal, and ID */
  specimen?: boolean
  /** Optional interactive overlay rendered inside the canvas (used by template editor) */
  interactiveOverlay?: (
    field: TemplateFieldConfig,
    renderedContent: React.ReactNode
  ) => React.ReactNode
}

export function CertificateCanvas({
  certificate,
  template,
  className = '',
  specimen = false,
  interactiveOverlay,
}: CertificateCanvasProps) {
  const isProduction = template.frameStyle === 'production'
  const isClassic = template.frameStyle === 'classic'
  const naturalDateRange = formatNaturalDateRange(
    certificate.startDate,
    certificate.endDate
  )
  const dateRange = formatDateRange(certificate.startDate, certificate.endDate)
  const issuedLabel = formatDisplayDate(certificate.issuedDate)
  const displayId = specimen
    ? 'SAMPLE-0000-000000'
    : certificate.id || 'FSI-2026-XXXXXX'

  function getFieldPositionStyle(field: TemplateFieldConfig): CSSProperties {
    const translateX =
      field.align === 'left'
        ? '0%'
        : field.align === 'right'
          ? '-100%'
          : '-50%'

    return {
      left: `${field.x}%`,
      top: `${field.y}%`,
      transform: `translate(${translateX}, -50%)`,
      textAlign: field.align,
      color: field.color,
    }
  }

  function renderFieldContent(field: TemplateFieldConfig) {
    if (isProduction && !template.backgroundImage) {
      switch (field.key) {
        case 'internName':
          return (
            <div
              style={{
                fontSize: `${field.size}cqi`,
                fontFamily: 'var(--font-serif-cert)',
              }}
              className="font-bold tracking-[-0.01em] whitespace-nowrap leading-none"
            >
              {certificate.internName || 'Intern Full Name'}
            </div>
          )
        case 'program':
          return (
            <div
              style={{ fontSize: `${field.size}cqi` }}
              className="whitespace-nowrap leading-snug"
            >
              for successfully completing{' '}
              <strong className="font-semibold">{certificate.hours || 0} hours</strong>{' '}
              as a{' '}
              <strong className="font-semibold">
                {certificate.program || 'Internship Role'}
              </strong>
              ,
            </div>
          )
        case 'hours':
          return (
            <div
              style={{ fontSize: `${field.size}cqi` }}
              className="whitespace-nowrap leading-snug"
            >
              {naturalDateRange}.
            </div>
          )
        case 'dates':
          return (
            <div
              style={{ fontSize: `${field.size}cqi` }}
              className="flex flex-col items-center whitespace-nowrap"
            >
              <span className="text-[0.82em] tracking-[0.06em] text-[#3a3347] uppercase">
                DATE OF ISSUANCE:
              </span>
              <span className="mt-[0.4cqi] font-heading font-bold">
                {issuedLabel}
              </span>
            </div>
          )
        case 'signatory':
          return (
            <div
              style={{ fontSize: `${field.size}cqi` }}
              className="flex flex-col items-center whitespace-nowrap"
            >
              <span className="text-[0.8em] tracking-[0.06em] text-[#3a3347] uppercase">
                AUTHORIZED SIGNATURE
              </span>
              <span
                className="mt-[2.8cqi] block h-px w-[18.5cqi] bg-[#bdb8c7]"
                aria-hidden
              />
              <span className="mt-[0.65cqi] text-[0.95em]">
                <strong className="font-semibold">
                  {certificate.signatoryName || 'Authorized Signatory'}
                </strong>
                {certificate.signatoryTitle
                  ? `, ${certificate.signatoryTitle}`
                  : ''}
              </span>
            </div>
          )
        case 'certificateId':
          return (
            <div
              style={{ fontSize: `${field.size}cqi` }}
              className="font-sans tracking-[0.04em] whitespace-nowrap uppercase"
            >
              CREDENTIAL ID:{' '}
              <span className="font-mono font-semibold">{displayId}</span> •
              FSUDOLAB.COM
            </div>
          )
        case 'qrCode':
          return (
            <div className="flex flex-col items-center">
              <div
                style={{ width: `${field.size}cqi`, height: `${field.size}cqi` }}
                className="rounded-[0.45cqi] border border-[#dcd7e6] bg-white p-[0.45cqi] shadow-2xs"
              >
                <QrPlaceholderSvg className="size-full" specimen={specimen} />
              </div>
            </div>
          )
      }
    }

    switch (field.key) {
      case 'internName':
        return (
          <div
            style={{ fontSize: `${field.size}cqi` }}
            className="font-heading font-semibold tracking-[-0.02em] whitespace-nowrap leading-tight"
          >
            {certificate.internName || 'Intern Full Name'}
          </div>
        )
      case 'program':
        return (
          <div
            style={{ fontSize: `${field.size}cqi` }}
            className="font-heading font-medium leading-snug whitespace-nowrap"
          >
            {certificate.program || 'OJT Program Title'}
          </div>
        )
      case 'hours':
        return (
          <div
            style={{ fontSize: `${field.size}cqi` }}
            className="font-medium whitespace-nowrap"
          >
            for successfully completing {certificate.hours || 0} supervised
            training hours
          </div>
        )
      case 'dates':
        return (
          <div
            style={{ fontSize: `${field.size}cqi` }}
            className="whitespace-nowrap opacity-90"
          >
            {dateRange} · Issued {issuedLabel}
          </div>
        )
      case 'signatory':
        return (
          <div
            style={{ fontSize: `${field.size}cqi` }}
            className="flex flex-col items-center whitespace-nowrap"
          >
            <span className="font-heading font-semibold">
              {certificate.signatoryName || 'Authorized Signatory'}
            </span>
            <span
              className="mt-[0.5cqi] block h-px w-[18cqi] bg-current opacity-25"
              aria-hidden
            />
            <span className="mt-[0.4cqi] text-[0.78em] opacity-75">
              {certificate.signatoryTitle || 'Program Director'}
            </span>
          </div>
        )
      case 'certificateId':
        return (
          <div
            style={{ fontSize: `${field.size}cqi` }}
            className="font-mono font-medium tracking-[0.06em] whitespace-nowrap"
          >
            ID: {displayId}
          </div>
        )
      case 'qrCode':
        return (
          <div className="flex flex-col items-center">
            <div
              style={{ width: `${field.size}cqi`, height: `${field.size}cqi` }}
              className="rounded-[0.6cqi] border border-slate-300/90 bg-white p-[0.55cqi] shadow-xs"
            >
              <QrPlaceholderSvg className="size-full" specimen={specimen} />
            </div>
            <span className="mt-[0.45cqi] font-mono text-[0.85cqi] tracking-wider text-slate-600 uppercase">
              {specimen ? 'Sample QR' : 'Scan to Verify'}
            </span>
          </div>
        )
    }
  }

  const orderedKeys: TemplateFieldKey[] = [
    'internName',
    'program',
    'hours',
    'dates',
    'signatory',
    'certificateId',
    'qrCode',
  ]

  return (
    <div
      style={{ containerType: 'inline-size' }}
      className={`relative w-full overflow-hidden rounded-[0.65rem] border border-line bg-white select-none shadow-[0_14px_38px_rgb(11_9_18/0.09)] ${
        isProduction && !template.backgroundImage
          ? 'aspect-[16/9]'
          : 'aspect-[1.414/1]'
      } ${className}`}
    >
      {/* Background layer */}
      {template.backgroundImage ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={template.backgroundImage}
          alt="Certificate template background"
          className="pointer-events-none absolute inset-0 size-full object-cover"
        />
      ) : isProduction ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-white"
        >
          <svg
            viewBox="0 0 1600 900"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full"
          >
            <defs>
              <linearGradient
                id="fs-ribbon-top"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#1b1443" />
                <stop offset="55%" stopColor="#5c1fc2" />
                <stop offset="100%" stopColor="#d126f2" />
              </linearGradient>
              <linearGradient
                id="fs-ribbon-side"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#1a123d" />
                <stop offset="45%" stopColor="#4c1ea8" />
                <stop offset="78%" stopColor="#7b21d4" />
                <stop offset="100%" stopColor="#b520ea" />
              </linearGradient>
            </defs>

            <polygon
              points="0,0 28,0 28,876 0,900"
              fill="url(#fs-ribbon-side)"
            />
            <polygon points="0,0 245,0 212,28 0,28" fill="#211447" />
            <polygon
              points="245,0 356,0 326,28 212,28"
              fill="url(#fs-ribbon-top)"
            />
            <polygon points="0,28 28,28 28,236 0,270" fill="#1e1342" />
            <polygon points="0,270 28,236 28,430 0,468" fill="#5e21c7" />

            <rect
              x="51"
              y="43"
              width="1498"
              height="814"
              fill="none"
              stroke="#c2becb"
              strokeWidth="1.4"
            />
            <path
              d="M 88,43 A 37,37 0 0,1 51,80 M 1512,43 A 37,37 0 0,0 1549,80 M 88,857 A 37,37 0 0,0 51,820 M 1512,857 A 37,37 0 0,1 1549,820"
              fill="none"
              stroke="#c2becb"
              strokeWidth="1.4"
            />
            <path
              d="M 62,210 L 62,53 L 218,53 M 1538,210 L 1538,53 L 1382,53 M 62,690 L 62,847 L 218,847 M 1538,690 L 1538,847 L 1382,847"
              fill="none"
              stroke="#c2becb"
              strokeWidth="1.2"
            />
            <g stroke="#c2becb" strokeWidth="1.4">
              <path d="M 38,43 H 64 M 51,30 V 56" />
              <path d="M 1536,43 H 1562 M 1549,30 V 56" />
              <path d="M 38,857 H 64 M 51,844 V 870" />
              <path d="M 1536,857 H 1562 M 1549,844 V 870" />
            </g>

            <line
              x1="286"
              y1="646"
              x2="1314"
              y2="646"
              stroke="#c7c3d0"
              strokeWidth="1.3"
            />
          </svg>

          {/* Top Brand Lockup */}
          <div className="absolute inset-x-0 top-[11.8%] flex flex-col items-center text-center">
            <div className="flex items-center gap-[1.15cqi]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/icon.png"
                alt=""
                className="size-[6.4cqi] object-contain"
              />
              <div className="text-left leading-none">
                <p className="font-heading text-[3.5cqi] font-bold tracking-[-0.02em]">
                  <span className="text-[#0b0912]">FSUDO</span>
                  <span className="text-[#7136d0]">LAB</span>
                </p>
                <p className="mt-[0.35cqi] text-[1.08cqi] font-medium tracking-[0.09em] text-[#1c1826] uppercase">
                  STUDIO FOR DIGITAL INNOVATION
                </p>
              </div>
            </div>
          </div>

          {/* Serif Display Heading & PRESENTED TO */}
          <div className="absolute inset-x-0 top-[29.2%] flex flex-col items-center text-center">
            <p
              style={{ fontFamily: 'var(--font-serif-cert)' }}
              className="text-[3.95cqi] font-bold tracking-[0.03em] text-[#211433] uppercase leading-none"
            >
              CERTIFICATE OF COMPLETION
            </p>
            <p className="mt-[2.2cqi] text-[1.4cqi] font-medium tracking-[0.22em] text-[#1f1a29] uppercase">
              PRESENTED TO
            </p>
          </div>

          {/* Center Scalloped Seal (dummy seal in specimen mode) */}
          <div className="absolute top-[83%] left-1/2 -translate-x-1/2 -translate-y-1/2">
            <VerifiedCredentialSeal
              className="size-[10.8cqi]"
              specimen={specimen}
            />
          </div>
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white via-[#fcfbfe] to-[#f6f3fb]"
        >
          <div
            className={`absolute inset-[3%] rounded-[0.5cqi] border ${
              isClassic
                ? 'border-[#cfc8dc] ring-1 ring-inset ring-[#e5e1ef]'
                : 'border-[#dcd6e8]'
            }`}
          />
          {isClassic && (
            <div className="absolute inset-[4.3%] rounded-[0.3cqi] border border-[#e5e1ef]" />
          )}

          <div className="absolute top-[3%] left-[3%] h-[3.2cqi] w-[3.2cqi] border-t-2 border-l-2 border-[#7136d0]/45" />
          <div className="absolute top-[3%] right-[3%] h-[3.2cqi] w-[3.2cqi] border-t-2 border-r-2 border-[#7136d0]/45" />
          <div className="absolute bottom-[3%] left-[3%] h-[3.2cqi] w-[3.2cqi] border-b-2 border-l-2 border-[#7136d0]/45" />
          <div className="absolute right-[3%] bottom-[3%] h-[3.2cqi] w-[3.2cqi] border-r-2 border-b-2 border-[#7136d0]/45" />

          <div className="absolute inset-x-0 top-[9%] flex flex-col items-center text-center">
            <div className="flex items-center gap-[1.1cqi]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/icon.png"
                alt=""
                className="size-[3.6cqi] object-contain"
              />
              <span className="font-heading text-[1.65cqi] font-semibold tracking-[0.14em] text-[#2c2540] uppercase">
                FSudoLab Institute
              </span>
            </div>
            <p className="mt-[2.2cqi] font-heading text-[2.95cqi] font-semibold tracking-[0.16em] text-[#0b0912] uppercase">
              Certificate of Completion
            </p>
            <div className="mt-[1.2cqi] flex items-center gap-[1cqi]">
              <span className="h-px w-[7cqi] bg-[#c7b3fa]" />
              <span className="text-[1.15cqi] font-medium tracking-[0.18em] text-[#7136d0] uppercase">
                On-the-Job Training Program
              </span>
              <span className="h-px w-[7cqi] bg-[#c7b3fa]" />
            </div>
            <p className="mt-[2.2cqi] text-[1.35cqi] text-[#4a4459]">
              This certifies that
            </p>
          </div>

          <div className="absolute top-[48.5%] left-1/2 h-px w-[46%] -translate-x-1/2 bg-[#e5e1ef]" />

          <p className="absolute inset-x-[8%] bottom-[5.2%] text-center text-[0.95cqi] tracking-wide text-[#5c556e]">
            Issued by FSudoLab for completion of company-supervised OJT training ·
            Template {template.version}
          </p>
        </div>
      )}

      {/* Positioned dynamic fields */}
      {orderedKeys.map((key) => {
        const field = template.fields[key]
        if (!field || !field.visible) return null

        const content = renderFieldContent(field)
        if (interactiveOverlay) {
          return (
            <div key={key} className="contents">
              {interactiveOverlay(field, content)}
            </div>
          )
        }

        return (
          <div
            key={key}
            style={getFieldPositionStyle(field)}
            className="absolute max-w-[84%]"
          >
            {content}
          </div>
        )
      })}

      {/* Large uncroppable diagonal SAMPLE watermark when in specimen mode */}
      {specimen && (
        <div
          aria-label="Sample watermark"
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden"
        >
          <div className="flex -rotate-[22deg] flex-col items-center justify-center gap-[0.6cqi] opacity-25">
            <span className="font-heading text-[16cqi] font-bold tracking-[0.26em] text-[#7136d0] uppercase leading-none">
              SAMPLE
            </span>
            <span className="font-mono text-[1.8cqi] font-bold tracking-[0.28em] text-[#211433] uppercase">
              NOT A VALID CERTIFICATE
            </span>
          </div>
        </div>
      )}

      {/* Revoked watermark stamp */}
      {!specimen && certificate.status === 'revoked' && (
        <div
          aria-label="Certificate revoked"
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-white/45 backdrop-blur-[1px]"
        >
          <div className="-rotate-12 rounded-[1cqi] border-[0.45cqi] border-error/80 bg-white/90 px-[4cqi] py-[1.4cqi] text-center shadow-lg">
            <span className="block font-heading text-[4.5cqi] font-bold tracking-[0.22em] text-error uppercase">
              Revoked
            </span>
            <span className="block text-[1.15cqi] font-semibold tracking-[0.14em] text-error/80 uppercase">
              No Longer Valid
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
