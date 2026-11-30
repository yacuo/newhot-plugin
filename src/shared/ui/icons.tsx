/** Icons: currentColor only, size controlled by the caller. */

import { FEATURED_ID } from '../config'

interface IconProps {
  size?: number
  className?: string
}

export function FlameIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3c.6 3.2-1.4 4.4-2.7 5.8C8 10.2 7 11.5 7 13.5A5 5 0 0 0 17 14c0-2.1-1-3.5-2.2-4.9C13.5 7.6 12.4 6.2 12 3Z" />
      <path d="M12 21a3 3 0 0 1-3-3c0-1.6 1.6-2.4 3-4.5 1.4 2.1 3 2.9 3 4.5a3 3 0 0 1-3 3Z" />
    </svg>
  )
}

export function SparklesIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3.5 13.8 9l5.5 1.8-5.5 1.8L12 18l-1.8-5.4L4.7 10.8 10.2 9 12 3.5Z" />
      <path d="M18.5 4.5v2.2M17.4 5.6h2.2" />
    </svg>
  )
}

export function BrainCircuitIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M12 5.5V9M12 15v3.5M5.5 12H9M15 12h3.5" />
      <circle cx="12" cy="4" r="1.6" />
      <circle cx="12" cy="20" r="1.6" />
      <circle cx="4" cy="12" r="1.6" />
      <circle cx="20" cy="12" r="1.6" />
    </svg>
  )
}

export function CodeIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m8.5 7-5 5 5 5" />
      <path d="m15.5 7 5 5-5 5" />
    </svg>
  )
}

export function OfficeIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="5" y="3.5" width="14" height="17" rx="2.5" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </svg>
  )
}

export function WandIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m4 20 10-10" />
      <path d="m13 5 1.2 2.8L17 9l-2.8 1.2L13 13l-1.2-2.8L9 9l2.8-1.2L13 5Z" />
      <path d="M19 14v2.4M20.2 15.2h-2.4" />
    </svg>
  )
}

export function ActivityIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 12h4l2.2-5 4.1 10L16 12h5" />
    </svg>
  )
}

export function ExternalIcon({ size = 13, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 16 16 8" />
      <path d="M9 8h7v7" />
    </svg>
  )
}

export function ChannelIcon({ id, size = 16, className }: IconProps & { id: string }) {
  if (id === FEATURED_ID) return <SparklesIcon size={size} className={className} />
  if (id === 'llm') return <BrainCircuitIcon size={size} className={className} />
  if (id === 'ai-coding') return <CodeIcon size={size} className={className} />
  if (id === 'ai-office') return <OfficeIcon size={size} className={className} />
  if (id === 'ai-creation') return <WandIcon size={size} className={className} />
  if (id === 'troubleshooting') return <ActivityIcon size={size} className={className} />

  return <OfficeIcon size={size} className={className} />
}
