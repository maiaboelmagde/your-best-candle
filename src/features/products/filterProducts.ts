import type { Product } from '../../types'

export type SortKey = 'featured' | 'newest' | 'priceAsc' | 'priceDesc'

export interface Filters {
    category: string 
    query: string
    sort: SortKey
}

export function filterProducts(products: Product[], filters: Filters): Product[] {
    const q = filters.query.trim().toLowerCase()

    const result = products.filter((p) => {
        const matchesCategory = filters.category === 'all' || p.category === filters.category
        const matchesQuery =
            !q || p.name.en.toLowerCase().includes(q) || p.name.ar.includes(q)
        return matchesCategory && matchesQuery
    })

    switch (filters.sort) {
        case 'newest':
            return result.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        case 'priceAsc':
            return result.sort((a, b) => a.price - b.price)
        case 'priceDesc':
            return result.sort((a, b) => b.price - a.price)
        default:
            return result.sort((a, b) => Number(b.featured) - Number(a.featured))
    }
}
