import { cn } from '@/lib/utils'
import type { Category } from '@/types'

const categoryColors: Record<Category, string> = {
  legal: 'bg-purple-100 text-purple-800',
  financial: 'bg-green-100 text-green-800',
  hr: 'bg-blue-100 text-blue-800',
  safety: 'bg-red-100 text-red-800',
  environmental: 'bg-teal-100 text-teal-800',
}

const categoryLabels: Record<Category, string> = {
  legal: 'Legal',
  financial: 'Financial',
  hr: 'HR',
  safety: 'Safety',
  environmental: 'Environmental',
}

export default function CategoryBadge({ category }: { category: Category }) {
  return (
    <span
      className={cn(
        'px-3 py-1 rounded-full text-sm font-medium',
        categoryColors[category]
      )}
    >
      {categoryLabels[category]}
    </span>
  )
}
