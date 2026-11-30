import { ChannelIcon } from '../../../shared/ui/icons'
import { formatCount } from '../../../shared/lib/format'
import type { ChannelNavItem } from '../model/types'

interface ChannelNavProps {
  items: ChannelNavItem[]
  activeId: string
  onSelect: (id: string) => void
}

/** Left rail: 精选 + the five NewHot channels. */
export function ChannelNav({ items, activeId, onSelect }: ChannelNavProps) {
  return (
    <nav className="nh-nav" aria-label="频道">
      <p className="nh-nav__label">频道</p>

      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={item.id === activeId ? 'nh-nav__item nh-nav__item--active' : 'nh-nav__item'}
          aria-pressed={item.id === activeId}
          onClick={() => onSelect(item.id)}
        >
          <span className="nh-nav__icon">
            <ChannelIcon id={item.id} size={17} />
          </span>
          <span className="nh-nav__text">{item.label}</span>
          <span className="nh-nav__count">{formatCount(item.count)}</span>
        </button>
      ))}
    </nav>
  )
}
