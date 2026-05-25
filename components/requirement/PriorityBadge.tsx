import { cn } from '@/lib/utils'
import type { Priority } from '@/types'

const priorityColors: Record<Priority, string> = {
  low: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-orange-100 text-orange-800',
  critical: 'bg-red-100 text-red-800',
}

const priorityLabels: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  critical: 'Critical',
}

export default function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span
      className={cn(
        'px-3 py-1 rounded-full text-sm font-medium',
        priorityColors[priority]
      )}
    >
      {priorityLabels[priority]}
    </span>
  )
}
