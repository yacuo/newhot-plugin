import { useEffect, useMemo, useRef, useState } from 'react'
import { useInfiniteScroll } from '../../../features/infinite-scroll'
import { SubcategoryTabs } from '../../../features/subcategory-tabs'
import {
  ALL_SUBCATEGORY,
  ARTICLE_PAGE_SIZE,
  FEATURED_ID,
  HOMEPAGE_URL,
} from '../../../shared/config'
import { formatCount } from '../../../shared/lib/format'
import { BrandLogo } from '../../../shared/ui/BrandLogo'
import { ExternalIcon } from '../../../shared/ui/icons'
import { ArticleFeed } from '../../../widgets/article-feed'
import { ChannelNav } from '../../../widgets/channel-nav'
import {
  buildChannelNav,
  buildSubcategoryTabs,
  findChannel,
  selectArticles,
} from '../model/derive'
import { useNewHotFeed } from '../model/useNewHotFeed'

/** Main panel: channel rail on the left, secondary tabs + article list on the right. */
export function NewHotIndexPage() {
  const feed = useNewHotFeed()
  const [channelId, setChannelId] = useState<string>(FEATURED_ID)
  const [subcategoryId, setSubcategoryId] = useState<string>(ALL_SUBCATEGORY)
  const scrollRef = useRef<HTMLDivElement>(null)

  const data = feed.data
  const navItems = useMemo(() => buildChannelNav(data), [data])
  const tabs = useMemo(() => buildSubcategoryTabs(data, channelId), [data, channelId])
  const channel = useMemo(() => findChannel(data, channelId), [data, channelId])
  const articles = useMemo(
    () => selectArticles(data, channelId, subcategoryId),
    [data, channelId, subcategoryId]
  )

  const paging = useInfiniteScroll({
    total: articles.length,
    pageSize: ARTICLE_PAGE_SIZE,
    resetKey: `${channelId}\u0000${subcategoryId}`,
    rootRef: scrollRef,
  })
  const visible = useMemo(
    () => articles.slice(0, paging.visibleCount),
    [articles, paging.visibleCount]
  )

  const featured = channelId === FEATURED_ID
  const windowDays = data?.window.days ?? 7
  const totalArticles = data?.articles.length ?? 0

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [channelId, subcategoryId])

  useEffect(() => {
    if (data === null || channelId === FEATURED_ID) return
    if (!data.channels.some((item) => item.id === channelId)) setChannelId(FEATURED_ID)
  }, [data, channelId])

  const selectChannel = (id: string) => {
    setChannelId(id)
    setSubcategoryId(ALL_SUBCATEGORY)
  }

  const stats =
    feed.loading && data === null
      ? '加载中…'
      : `${formatCount(totalArticles)} 篇 · 最近 ${windowDays} 天`

  const activeSubcategory = channel?.subcategories.find((item) => item.id === subcategoryId)
  const emptyHref = featured
    ? HOMEPAGE_URL
    : (subcategoryId === ALL_SUBCATEGORY ? channel?.url : activeSubcategory?.url) || HOMEPAGE_URL

  const eyebrow = featured ? 'NEWHOT / FEATURED' : `NEWHOT / ${channel?.labelEn ?? ''}`
  const title = featured ? '精选' : (channel?.label ?? '')
  const description = featured
    ? `最近 ${windowDays} 天全站更新，按发布时间倒序。`
    : (channel?.description ?? '')

  return (
    <div className="nh-page">
      <header className="nh-header">
        <a
          className="nh-brand-link"
          href={HOMEPAGE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="打开 NewHot 首页"
        >
          <BrandLogo size={21} />
          <span className="nh-brand-sub">AI 资讯索引</span>
        </a>

        <div className="nh-header__right">
          <span className="nh-stats">{stats}</span>
          <a className="nh-cta" href={HOMEPAGE_URL} target="_blank" rel="noopener noreferrer">
            打开网站
            <ExternalIcon />
          </a>
        </div>
      </header>

      <div className="nh-shell">
        <aside className="nh-side">
          <ChannelNav items={navItems} activeId={channelId} onSelect={selectChannel} />
        </aside>

        <main className="nh-main">
          <section className="nh-content">
            <p className="nh-eyebrow">{eyebrow}</p>
            <h1 className="nh-title">{title}</h1>
            {description !== '' && <p className="nh-desc">{description}</p>}

            {!featured && tabs.length > 0 && (
              <SubcategoryTabs
                items={tabs}
                activeId={subcategoryId}
                onSelect={setSubcategoryId}
              />
            )}

            <p className="nh-window">
              <span>{windowDays} 天窗口</span>
              {data?.window.since !== undefined && data.window.since !== '' && (
                <span>· 自 {data.window.since}</span>
              )}
            </p>
          </section>

          <div className="nh-scroll" ref={scrollRef}>
            {feed.error !== null && (
              <div className="nh-error" role="alert">
                <span>{feed.error}</span>
                <button type="button" onClick={feed.retry}>
                  重试
                </button>
              </div>
            )}

            {feed.loading && data === null && <FeedSkeleton />}

            {data !== null && (
              <ArticleFeed
                articles={visible}
                total={articles.length}
                channels={data.channels}
                showChannel={featured}
                windowDays={windowDays}
                hasMore={paging.hasMore}
                onLoadMore={paging.loadMore}
                emptyHref={emptyHref}
                emptyLabel={featured ? '去网站查看全部' : '去网站查看该频道全部内容'}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

function FeedSkeleton() {
  return (
    <div className="nh-feed" aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="nh-skeleton">
          <span className="nh-skeleton__meta" />
          <span className="nh-skeleton__title" />
          <span className="nh-skeleton__line" />
        </div>
      ))}
    </div>
  )
}
