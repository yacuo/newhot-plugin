import { FlameIcon } from './icons'

interface BrandLogoProps {
  size?: number
}

/** Text wordmark with a small flame mark; no remote images. */
export function BrandLogo({ size = 22 }: BrandLogoProps) {
  return (
    <span className="nh-brand">
      <span className="nh-brand__mark">
        <FlameIcon size={size} />
      </span>
      <span className="nh-brand__word">
        New<span className="nh-brand__hot">Hot</span>
      </span>
    </span>
  )
}
