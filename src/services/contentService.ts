import contentData from '../data/site-content.json'
import type { SiteContent } from '../types'

const content = contentData as SiteContent

export const getReviews = () => content.reviews
export const getInstagramImages = () => content.instagramImages
