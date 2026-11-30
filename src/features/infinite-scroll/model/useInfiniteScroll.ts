import { useCallback, useEffect, useState } from 'react'
import type { RefObject } from 'react'

interface UseInfiniteScrollOptions {
  total: number
  pageSize: number
  /** Changing this resets the visible count (channel / subcategory switch). */
  resetKey: string
  /** The element that actually scrolls the article list. */
  rootRef: RefObject<HTMLElement | null>
}

export interface InfiniteScrollState {
  visibleCount: number
  hasMore: boolean
  loadMore: () => void
}

/**
 * Client-side infinite scroll over an already-loaded list.
 *
 * A scroll listener is used instead of IntersectionObserver so short lists
 * keep filling until the container can actually scroll, and so the observer
 * does not stay “intersecting” after the first automatic load.
 */
export function useInfiniteScroll({
  total,
  pageSize,
  resetKey,
  rootRef,
}: UseInfiniteScrollOptions): InfiniteScrollState {
  const [visibleCount, setVisibleCount] = useState(pageSize)

  useEffect(() => {
    setVisibleCount(pageSize)
  }, [resetKey, total, pageSize])

  const loadMore = useCallback(() => {
    setVisibleCount((count) => Math.min(total, Math.max(count, 0) + pageSize))
  }, [total, pageSize])

  const hasMore = visibleCount < total

  useEffect(() => {
    const root = rootRef.current
    if (root === null || !hasMore) return

    const check = () => {
      if (root.scrollHeight - root.scrollTop - root.clientHeight < 320) loadMore()
    }

    root.addEventListener('scroll', check, { passive: true })
    check()

    return () => root.removeEventListener('scroll', check)
  }, [hasMore, loadMore, rootRef])

  return {
    visibleCount: Math.min(visibleCount, total),
    hasMore,
    loadMore,
  }
}
