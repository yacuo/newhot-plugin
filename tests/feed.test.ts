import assert from 'node:assert/strict'
import test from 'node:test'
import { toArticles } from '../src/entities/article/lib/normalize.ts'
import { toChannels } from '../src/entities/channel/lib/normalize.ts'
import {
  buildChannelNav,
  buildSubcategoryTabs,
  findChannel,
  selectArticles,
} from '../src/pages/newhot-index/model/derive.ts'
import { formatCount, formatDate, formatDay } from '../src/shared/lib/format.ts'

const channelsRaw = {
  channels: [
    {
      id: 'llm',
      label: '模型与产品',
      labelEn: 'MODEL & PRODUCT',
      description: '模型动态',
      url: 'https://newhot.org/llm/',
      count: 2,
      latestPublished: '2026-11-29',
      subcategories: [
        {
          id: 'release',
          label: '新模型发布',
          description: '',
          url: 'https://newhot.org/llm/release/',
          count: 1,
          latestPublished: '2026-11-29',
        },
        {
          id: 'news',
          label: '官方新闻',
          description: '',
          url: 'https://newhot.org/llm/news/',
          count: 1,
          latestPublished: '2026-11-28',
        },
      ],
    },
    { id: '', label: '坏数据' },
  ],
}

const articlesRaw = {
  generatedAt: '2026-11-29T15:35:20.993Z',
  window: { days: 7, since: '2026-11-23' },
  items: [
    {
      id: 'release/a',
      title: 'A 发布',
      description: 'A 描述',
      url: 'https://newhot.org/release/a/',
      channel: 'llm',
      subcategory: 'release',
      publishedAt: '2026-11-28',
    },
    {
      id: 'news/b',
      title: 'B 新闻',
      description: '',
      url: 'https://newhot.org/news/b/',
      channel: 'llm',
      subcategory: 'news',
      publishedAt: '2026-11-29',
    },
    {
      id: 'release/a',
      title: '重复条目',
      description: '',
      url: 'https://newhot.org/release/a/',
      channel: 'llm',
      subcategory: 'release',
      publishedAt: '2026-11-27',
    },
    {
      id: 'bad/c',
      title: '缺少链接',
      description: '',
      url: '',
      channel: 'llm',
      subcategory: 'news',
      publishedAt: '2026-11-29',
    },
    null,
  ],
}

const channels = toChannels(channelsRaw)
const articles = toArticles(articlesRaw)
const feed = {
  generatedAt: '2026-11-29T15:35:20.993Z',
  window: { days: 7, since: '2026-11-23' },
  channels,
  articles,
}

test('toArticles keeps valid rows, dedupes by id and sorts newest first', () => {
  assert.equal(articles.length, 2)
  assert.deepEqual(
    articles.map((article) => article.id),
    ['news/b', 'release/a']
  )
})

test('toChannels drops malformed rows and normalises subcategories', () => {
  assert.equal(channels.length, 1)
  assert.equal(channels[0]?.id, 'llm')
  assert.deepEqual(
    channels[0]?.subcategories.map((item) => item.id),
    ['release', 'news']
  )
})

test('buildChannelNav adds 精选 and counts articles per channel', () => {
  assert.deepEqual(buildChannelNav(feed), [
    { id: 'featured', label: '精选', count: 2 },
    { id: 'llm', label: '模型与产品', count: 2 },
  ])
  assert.deepEqual(buildChannelNav(null), [])
})

test('buildSubcategoryTabs adds 全部 with counts from the article snapshot', () => {
  assert.deepEqual(buildSubcategoryTabs(feed, 'llm'), [
    { id: 'all', label: '全部', count: 2 },
    { id: 'release', label: '新模型发布', count: 1 },
    { id: 'news', label: '官方新闻', count: 1 },
  ])
  assert.deepEqual(buildSubcategoryTabs(feed, 'featured'), [])
})

test('selectArticles handles featured, channel and subcategory scopes', () => {
  assert.equal(selectArticles(feed, 'featured', 'all').length, 2)
  assert.equal(selectArticles(feed, 'llm', 'all').length, 2)
  assert.deepEqual(
    selectArticles(feed, 'llm', 'release').map((article) => article.id),
    ['release/a']
  )
  assert.deepEqual(selectArticles(feed, 'other', 'all'), [])
})

test('findChannel returns null for 精选 and unknown ids', () => {
  assert.equal(findChannel(feed, 'featured'), null)
  assert.equal(findChannel(feed, 'missing'), null)
  assert.equal(findChannel(feed, 'llm')?.label, '模型与产品')
})

test('formatting helpers stay stable', () => {
  assert.equal(formatCount(1234), '1,234')
  assert.equal(formatCount(Number.NaN), '0')
  assert.equal(formatDate('2026-11-29'), '11月29日')
  assert.equal(formatDate('not-a-date'), 'not-a-date')
  assert.equal(formatDay('2026-11-29T15:35:20.993Z'), '2026-11-29')
  assert.equal(formatDay('bad'), '')
})
