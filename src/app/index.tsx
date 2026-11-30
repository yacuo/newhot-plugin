/**
 * NewHot browser entry (FSD app layer):
 * inject styles and register the sidebar icon + main panel slots.
 */
import { NewHotIndexPage } from '../pages/newhot-index'
import { SidebarIcon } from '../shared/ui/SidebarIcon'
import { injectStyles } from './styles'

export const name = 'dsh-plugin-newhot'

/** Pure UI plugin: only depends on the host slots service. */
export const inject = ['slots']

interface SlotsService {
  inject(slot: string, register: () => unknown): unknown
  register(meta: Record<string, unknown>, component: unknown): unknown
}

interface ClientContext {
  slots: SlotsService
}

export function apply(ctx: ClientContext): void {
  injectStyles()

  ctx.slots.inject('sidebar.panellist', () =>
    ctx.slots.register(
      {
        name: 'sidebar.panellist',
        id: 'newhot',
        order: 41,
        label: 'NewHot',
      },
      SidebarIcon
    )
  )

  ctx.slots.inject('main', () =>
    ctx.slots.register(
      {
        name: 'main',
        key: 'newhot',
      },
      NewHotIndexPage
    )
  )
}
