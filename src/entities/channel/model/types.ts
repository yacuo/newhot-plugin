/** Channel metadata returned by newhot-api, including the secondary taxonomy. */

export interface ChannelSubcategory {
  id: string
  label: string
  description: string
  url: string
  count: number
  latestPublished: string | null
}

export interface Channel {
  id: string
  label: string
  labelEn: string
  description: string
  url: string
  count: number
  latestPublished: string | null
  subcategories: ChannelSubcategory[]
}
