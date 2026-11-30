/** The only network entry: load the channel index and the 7-day article snapshot. */

import type { Article } from '../../../entities/article'
import { toArticles } from '../../../entities/article'
import type { Channel } from '../../../entities/channel'
import { toChannels } from '../../../entities/channel'
import {
  API_BASE,
  ARTICLES_PATH,
  CHANNELS_PATH,
  CLIENT_HEADER,
  CLIENT_ID,
  FEED_TTL_MS,
} from '../../../shared/config'

export interface FeedWindow {
  days: number
  since: string
}

export interface Feed {
  generatedAt: string
  window: FeedWindow
  channels: Channel[]
  articles: Article[]
}

let cache: { at: number; data: Feed } | null = null

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function text(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function toWindow(value: unknown): FeedWindow {
  const row = isRecord(value) ? value : {}
  const days = typeof row.days === 'number' && Number.isFinite(row.days) ? row.days : 7

  return { days, since: text(row.since).slice(0, 10) }
}

async function request(path: string): Promise<unknown> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { [CLIENT_HEADER]: CLIENT_ID },
    // 插件自己已有 10 分钟内存缓存；这里让浏览器向 API 重新校验，
    // 避免内容更新后页面仍读到 max-age=600 的旧响应。
    cache: 'no-cache',
  })

  if (!response.ok) {
    throw new Error(`接口请求失败（${response.status}）`)
  }

  return response.json()
}

export async function loadFeed(): Promise<Feed> {
  if (cache !== null && Date.now() - cache.at < FEED_TTL_MS) return cache.data

  const [channelsPayload, articlesPayload] = await Promise.all([
    request(CHANNELS_PATH),
    request(ARTICLES_PATH),
  ])

  const data: Feed = {
    generatedAt: isRecord(articlesPayload) ? text(articlesPayload.generatedAt) : '',
    window: isRecord(articlesPayload) ? toWindow(articlesPayload.window) : toWindow(null),
    channels: toChannels(channelsPayload),
    articles: toArticles(articlesPayload),
  }

  cache = { at: Date.now(), data }
  return data
}
