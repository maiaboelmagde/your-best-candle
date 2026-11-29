//TODO:
// All data access goes through this file. 
//Components never import the JSON directly. When a REST API arrives later, only this file changes.
import productsData from '../data/products.json'
import categoriesData from '../data/categories.json'
import faqsData from '../data/faqs.json'
import type { Product, Category, FAQ, CategoryId } from '../types'

const products = productsData as Product[]
const categories = categoriesData as Category[]
const faqs = faqsData as FAQ[]

export const getProducts = () => products
export const getCategories = () => categories
export const getFaqs = () => faqs

export const getProductBySlug = (slug: string) =>
  products.find((p) => p.slug === slug)

export const getFeaturedProducts = () => products.filter((p) => p.featured)

export const getNewProducts = () => products.filter((p) => p.isNew)

export const getRelatedProducts = (product: Product, limit = 4) => {
  const others = products.filter((p) => p.id !== product.id)
  const sameCategory = others.filter((p) => p.category === product.category)
  const rest = others.filter((p) => p.category !== product.category)
  return [...sameCategory, ...rest].slice(0, limit)
}

export const getProductsByCategory = (id: CategoryId) =>
  products.filter((p) => p.category === id)

export const getCustomizableProducts = () => products.filter((p) => p.customizable)
