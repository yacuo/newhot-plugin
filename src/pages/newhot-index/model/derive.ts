/** Pure selectors for the page: navigation counts, tabs and article filtering. */

import type { Article } from '../../../entities/article'
import type { Channel } from '../../../entities/channel'
import type { ChannelNavItem } from '../../../widgets/channel-nav'
import type { SubcategoryTab } from '../../../features/subcategory-tabs'
import { ALL_SUBCATEGORY, FEATURED_ID } from '../../../shared/config'
import type { Feed } from '../api/loadFeed'

function countByChannel(articles: Article[]): Map<string, number> {
  const counts = new Map<string, number>()

  for (const article of articles) {
    counts.set(article.channel, (counts.get(article.channel) ?? 0) + 1)
  }

  return counts
}

export function buildChannelNav(feed: Feed | null): ChannelNavItem[] {
  if (feed === null) return []

  const counts = countByChannel(feed.articles)

  return [
    { id: FEATURED_ID, label: '精选', count: feed.articles.length },
    ...feed.channels.map((channel) => ({
      id: channel.id,
      label: channel.label,
      count: counts.get(channel.id) ?? 0,
    })),
  ]
}

export function findChannel(feed: Feed | null, channelId: string): Channel | null {
  if (feed === null || channelId === FEATURED_ID) return null

  return feed.channels.find((channel) => channel.id === channelId) ?? null
}

export function buildSubcategoryTabs(feed: Feed | null, channelId: string): SubcategoryTab[] {
  const channel = findChannel(feed, channelId)
  if (feed === null || channel === null) return []

  const channelArticles = feed.articles.filter((article) => article.channel === channel.id)

  return [
    { id: ALL_SUBCATEGORY, label: '全部', count: channelArticles.length },
    ...channel.subcategories.map((subcategory) => ({
      id: subcategory.id,
      label: subcategory.label,
      count: channelArticles.filter((article) => article.subcategory === subcategory.id).length,
    })),
  ]
}

export function selectArticles(
  feed: Feed | null,
  channelId: string,
  subcategoryId: string
): Article[] {
  if (feed === null) return []

  const scoped =
    channelId === FEATURED_ID
      ? feed.articles
      : feed.articles.filter((article) => article.channel === channelId)

  if (subcategoryId === ALL_SUBCATEGORY) return scoped

  return scoped.filter((article) => article.subcategory === subcategoryId)
}
