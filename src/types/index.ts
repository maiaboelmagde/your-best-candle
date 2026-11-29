export type LocalizedText = { en: string; ar: string }

export type CategoryId =
  | 'flower'
  | 'decorative'
  | 'jar'
  | 'bubble'
  | 'customized'
  | 'gift-box'

export interface Category {
  id: CategoryId
  slug: string
  name: LocalizedText
  image: string
}

export interface ProductColor {
  id: string
  name: LocalizedText
  hex: string
}

export interface ProductScent {
  id: string
  name: LocalizedText
}

export interface Product {
  id: string
  slug: string
  name: LocalizedText
  description: LocalizedText
  category: CategoryId
  price: number // EGP
  images: string[]
  colors: ProductColor[]
  scents: ProductScent[]
  dimensions: string
  weight: string
  inStock: boolean
  featured: boolean
  isNew: boolean
  customizable: boolean
  supportsName: boolean
  createdAt: string // ISO date, used for "newest" sorting
}

export interface FAQ {
  id: string
  question: LocalizedText
  answer: LocalizedText
}

export interface CartItem {
  key: string // unique per product + options combination
  productId: string
  slug: string
  name: LocalizedText
  image: string
  unitPrice: number
  quantity: number
  colorId?: string
  scentId?: string
  customName?: string
  customNotes?: string
}

export interface Review {
  id: string
  name: string
  text: LocalizedText
}

export interface SiteContent {
  reviews: Review[]
  instagramImages: string[]
}
