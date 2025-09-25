import type { Property } from '@/types/Property'

/**
 * Validation utilities for data integrity
 */

/**
 * Validate property ID
 */
export const isValidPropertyId = (id: unknown): id is number => {
  return typeof id === 'number' && id > 0 && Number.isInteger(id)
}

/**
 * Validate property data structure
 */
export const isValidProperty = (data: unknown): data is Property => {
  if (!data || typeof data !== 'object') return false

  const prop = data as Record<string, unknown>

  return (
    isValidPropertyId(prop['id']) &&
    typeof prop['title'] === 'string' &&
    (prop['title'] as string).trim().length > 0 &&
    typeof prop['price'] === 'number' &&
    (prop['price'] as number) >= 0 &&
    typeof prop['bedrooms'] === 'number' &&
    (prop['bedrooms'] as number) >= 0 &&
    Number.isInteger(prop['bedrooms']) &&
    typeof prop['location'] === 'string' &&
    (prop['location'] as string).trim().length > 0 &&
    typeof prop['image'] === 'string' &&
    (prop['image'] as string).trim().length > 0 &&
    isValidUrl(prop['image'] as string)
  )
}

/**
 * Validate URL format
 */
export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * Validate search query
 */
export const isValidSearchQuery = (query: string): boolean => {
  return typeof query === 'string' && query.length <= 100
}

/**
 * Validate bedroom filter
 */
export const isValidBedroomFilter = (bedrooms: unknown): bedrooms is number | null => {
  return bedrooms === null || (typeof bedrooms === 'number' && bedrooms >= 1 && bedrooms <= 10)
}

/**
 * Validate sort option
 */
export const isValidSortOption = (sort: unknown): sort is 'price-asc' | 'price-desc' | null => {
  return sort === null || sort === 'price-asc' || sort === 'price-desc'
}
