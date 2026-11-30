/** Fixed entry points for the site and the API. All URLs are assembled here. */

const FALLBACK_API_BASE = 'https://api.newhot.org'

export const API_BASE = (
  typeof __NEWHOT_API_BASE__ === 'string' && __NEWHOT_API_BASE__
    ? __NEWHOT_API_BASE__
    : FALLBACK_API_BASE
).replace(/\/+$/, '')

export const CHANNELS_PATH = '/v1/channels'
export const ARTICLES_PATH = '/v1/articles/all'

/** Sent on every request so newhot-api can exempt the official client from rate limiting. */
export const CLIENT_HEADER = 'X-NewHot-Client'

const VERSION =
  typeof __PLUGIN_VERSION__ === 'string' && __PLUGIN_VERSION__ ? __PLUGIN_VERSION__ : '0.0.0'

export const CLIENT_ID = `dsh-plugin-newhot/${VERSION}`

/** Site homepage used by the brand block, the CTA and the footer. */
export const HOMEPAGE_URL = 'https://newhot.org/'

/** Virtual channel that aggregates every article in the current window. */
export const FEATURED_ID = 'featured'

/** Pseudo subcategory used by the “全部” tab. */
export const ALL_SUBCATEGORY = 'all'

/** Articles loaded per batch when the list scrolls to the bottom. */
export const ARTICLE_PAGE_SIZE = 20

/** In-process cache for the feed; keeps the plugin at two API requests per 10 minutes. */
export const FEED_TTL_MS = 10 * 60_000
