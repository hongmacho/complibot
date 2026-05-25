import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Category, Priority, Status } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const CATEGORIES: Category[] = ['legal', 'financial', 'hr', 'safety', 'environmental']
export const PRIORITIES: Priority[] = ['low', 'medium', 'high', 'critical']
export const STATUSES: Status[] = ['pending', 'in_progress', 'completed', 'overdue']

export const CATEGORY_LABELS: Record<Category, string> = {
  legal: 'Legal',
  financial: 'Financial',
  hr: 'HR',
  safety: 'Safety',
  environmental: 'Environmental',
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  critical: 'Critical',
}

export const STATUS_LABELS: Record<Status, string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
  overdue: 'Overdue',
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function isOverdue(dueDate: string | null, status: Status): boolean {
  if (!dueDate || status === 'completed') return false
  return new Date(dueDate) < new Date()
}
