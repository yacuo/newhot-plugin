import { useCallback, useEffect, useState } from 'react'
import type { Feed } from '../api/loadFeed'
import { loadFeed } from '../api/loadFeed'

export interface FeedState {
  data: Feed | null
  loading: boolean
  error: string | null
  retry: () => void
}

/** Page data: load once, keep the previous result while retrying. */
export function useNewHotFeed(): FeedState {
  const [data, setData] = useState<Feed | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [nonce, setNonce] = useState(0)

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError(null)

    loadFeed()
      .then((feed) => {
        if (alive) setData(feed)
      })
      .catch((cause: unknown) => {
        if (!alive) return
        setError(cause instanceof Error ? cause.message : '无法加载 NewHot 数据')
      })
      .finally(() => {
        if (alive) setLoading(false)
      })

    return () => {
      alive = false
    }
  }, [nonce])

  const retry = useCallback(() => setNonce((value) => value + 1), [])

  return { data, loading, error, retry }
}
