import { cn } from '@/lib/utils'
import type { Status } from '@/types'

const statusColors: Record<Status, string> = {
  pending: 'bg-gray-100 text-gray-800',
  in_progress: 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
  overdue: 'bg-red-100 text-red-800',
}

const statusLabels: Record<Status, string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
  overdue: 'Overdue',
}

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={cn(
        'px-3 py-1 rounded-full text-sm font-medium',
        statusColors[status]
      )}
    >
      {statusLabels[status]}
    </span>
  )
}
