export interface AffiliateBrand {
  affiliateUrl: string
  affiliateUrls?: string[]
}

export function pickAffiliateUrl(brand: AffiliateBrand): string {
  const pool = brand.affiliateUrls?.length ? brand.affiliateUrls : [brand.affiliateUrl]
  if (pool.length === 1) return pool[0]
  return pool[Math.floor(Math.random() * pool.length)]
}

export function setRandomAffiliateHref(event: Event, brand: AffiliateBrand): void {
  const el = event.currentTarget as HTMLAnchorElement | null
  if (el && brand.affiliateUrls && brand.affiliateUrls.length > 1) {
    el.href = pickAffiliateUrl(brand)
  }
}
