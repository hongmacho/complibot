import { cn } from '@/lib/utils'

interface StatCardProps {
  label: string
  value: number | string
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple'
}

const colorClasses = {
  blue: 'bg-blue-50 border-blue-200',
  green: 'bg-green-50 border-green-200',
  yellow: 'bg-yellow-50 border-yellow-200',
  red: 'bg-red-50 border-red-200',
  purple: 'bg-purple-50 border-purple-200',
}

export default function StatCard({
  label,
  value,
  color = 'blue',
}: StatCardProps) {
  return (
    <div
      className={cn(
        'p-6 rounded-lg border',
        colorClasses[color]
      )}
    >
      <p className="text-gray-600 text-sm font-medium">{label}</p>
      <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
    </div>
  )
}
