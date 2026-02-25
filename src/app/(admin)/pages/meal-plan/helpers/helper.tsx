import { MealCategory } from '@/services/meal-planApi'

export const getImageUrl = (path?: string): string => {
  if (!path) return '/placeholder.png'
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) return path
  return path
}

export const getCategoryId = (cat: MealCategory | string | undefined): string => {
  if (!cat) return ''
  if (typeof cat === 'string') return cat
  return cat._id
}

export const getCategoryName = (cat: MealCategory | string | undefined, categories: MealCategory[]): string => {
  if (!cat) return '—'
  if (typeof cat === 'string') {
    return categories.find((c) => c._id === cat)?.name ?? cat
  }
  return cat.name
}
