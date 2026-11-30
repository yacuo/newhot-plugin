import type { SubcategoryTab } from '../model/types'

interface SubcategoryTabsProps {
  items: SubcategoryTab[]
  activeId: string
  onSelect: (id: string) => void
}

/** Secondary navigation: 全部 + the channel's subcategories. */
export function SubcategoryTabs({ items, activeId, onSelect }: SubcategoryTabsProps) {
  return (
    <div className="nh-tabs" role="group" aria-label="二级分类">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={item.id === activeId ? 'nh-tab nh-tab--active' : 'nh-tab'}
          aria-pressed={item.id === activeId}
          onClick={() => onSelect(item.id)}
        >
          <span>{item.label}</span>
          <span className="nh-tab__count">{item.count}</span>
        </button>
      ))}
    </div>
  )
}
