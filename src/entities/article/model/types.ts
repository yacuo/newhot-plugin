/** Article metadata returned by newhot-api; the plugin never requests the body. */

export interface Article {
  id: string
  title: string
  description: string
  url: string
  channel: string
  subcategory: string
  /** `YYYY-MM-DD` */
  publishedAt: string
}
