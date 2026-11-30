/** Normalise `/v1/articles/all` into `Article[]`; malformed rows are dropped. */

import type { Article } from '../model/types'

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function toArticle(value: unknown): Article | null {
  if (!isRecord(value)) return null

  const id = text(value.id)
  const title = text(value.title)
  const url = text(value.url)
  const channel = text(value.channel)
  const subcategory = text(value.subcategory)
  const publishedAt = text(value.publishedAt)

  if (!id || !title || !channel || !subcategory || !publishedAt) return null
  if (!/^https?:\/\//i.test(url)) return null

  return {
    id,
    title,
    description: text(value.description),
    url,
    channel,
    subcategory,
    publishedAt: publishedAt.slice(0, 10),
  }
}

/** Newest first, then stable by id. */
export function toArticles(raw: unknown): Article[] {
  if (!isRecord(raw) || !Array.isArray(raw.items)) return []

  const seen = new Set<string>()
  const articles: Article[] = []

  for (const item of raw.items) {
    const article = toArticle(item)
    if (article === null || seen.has(article.id)) continue
    seen.add(article.id)
    articles.push(article)
  }

  return articles.sort(
    (left, right) =>
      right.publishedAt.localeCompare(left.publishedAt) || left.id.localeCompare(right.id)
  )
}
