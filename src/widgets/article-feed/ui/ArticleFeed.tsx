import { useMemo } from 'react'
import type { Article } from '../../../entities/article'
import type { Channel } from '../../../entities/channel'
import { formatCount, formatDate } from '../../../shared/lib/format'
import { ExternalIcon } from '../../../shared/ui/icons'

interface ArticleFeedProps {
  /** The current page of articles; the page component slices this list. */
  articles: Article[]
  /** Total number of articles after channel / subcategory filtering. */
  total: number
  channels: Channel[]
  showChannel: boolean
  windowDays: number
  hasMore: boolean
  onLoadMore: () => void
  /** When a 7-day window has no rows, point readers at the full archive. */
  emptyHref?: string
  emptyLabel?: string
}

/** Vertical article list with metadata and infinite scroll. */
export function ArticleFeed({
  articles,
  total,
  channels,
  showChannel,
  windowDays,
  hasMore,
  onLoadMore,
  emptyHref,
  emptyLabel = '去网站查看全部',
}: ArticleFeedProps) {
  const channelMap = useMemo(
    () => new Map(channels.map((channel) => [channel.id, channel])),
    [channels]
  )

  if (total === 0) {
    return (
      <div className="nh-empty">
        <p>最近 {windowDays} 天这个分类还没有内容。</p>
        {emptyHref !== undefined && emptyHref !== '' && (
          <a
            className="nh-empty__link"
            href={emptyHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {emptyLabel}
            <ExternalIcon />
          </a>
        )}
      </div>
    )
  }

  return (
    <div className="nh-feed">
      <ul className="nh-list">
        {articles.map((article) => {
          const channel = channelMap.get(article.channel)
          const subcategory = channel?.subcategories.find(
            (item) => item.id === article.subcategory
          )

          return (
            <li key={article.id} className="nh-article">
              <a
                className="nh-article__link"
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                title={article.title}
              >
                <span className="nh-article__meta">
                  {showChannel && (
                    <span className="nh-chip nh-chip--accent">{channel?.label ?? article.channel}</span>
                  )}
                  <span className="nh-chip">{subcategory?.label ?? article.subcategory}</span>
                  <time className="nh-date" dateTime={article.publishedAt}>
                    {formatDate(article.publishedAt)}
                  </time>
                  <ExternalIcon className="nh-article__arrow" />
                </span>

                <span className="nh-article__title">{article.title}</span>

                {article.description !== '' && (
                  <span className="nh-article__desc">{article.description}</span>
                )}
              </a>
            </li>
          )
        })}
      </ul>

      <div className="nh-more">
        {hasMore ? (
          <button type="button" className="nh-more__button" onClick={onLoadMore}>
            加载更多
          </button>
        ) : (
          <p className="nh-more__status">已加载全部 {formatCount(total)} 篇</p>
        )}
      </div>
    </div>
  )
}
