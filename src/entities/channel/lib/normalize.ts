/** Normalise `/v1/channels` into `Channel[]`; malformed rows are dropped. */

import type { Channel, ChannelSubcategory } from '../model/types'

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function count(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.trunc(value)) : 0
}

function latest(value: unknown): string | null {
  const valueText = text(value)
  return valueText === '' ? null : valueText.slice(0, 10)
}

function toSubcategory(value: unknown): ChannelSubcategory | null {
  if (!isRecord(value)) return null

  const id = text(value.id)
  const label = text(value.label)
  if (!id || !label) return null

  return {
    id,
    label,
    description: text(value.description),
    url: text(value.url),
    count: count(value.count),
    latestPublished: latest(value.latestPublished),
  }
}

function toChannel(value: unknown): Channel | null {
  if (!isRecord(value)) return null

  const id = text(value.id)
  const label = text(value.label)
  if (!id || !label) return null

  const subcategories = Array.isArray(value.subcategories)
    ? value.subcategories
        .map(toSubcategory)
        .filter((item): item is ChannelSubcategory => item !== null)
    : []

  return {
    id,
    label,
    labelEn: text(value.labelEn),
    description: text(value.description),
    url: text(value.url),
    count: count(value.count),
    latestPublished: latest(value.latestPublished),
    subcategories,
  }
}

export function toChannels(raw: unknown): Channel[] {
  if (!isRecord(raw) || !Array.isArray(raw.channels)) return []

  return raw.channels
    .map(toChannel)
    .filter((item): item is Channel => item !== null)
}
