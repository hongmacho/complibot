export type Category = 'legal' | 'financial' | 'hr' | 'safety' | 'environmental'
export type Priority = 'low' | 'medium' | 'high' | 'critical'
export type Status = 'pending' | 'in_progress' | 'completed' | 'overdue'

export interface Requirement {
  id: string
  title: string
  description: string | null
  category: Category
  priority: Priority
  status: Status
  dueDate: string | null
  assignee: string | null
  notes: string | null
  createdAt: Date
  updatedAt: Date
}

export interface DashboardStats {
  total: number
  completed: number
  pending: number
  inProgress: number
  overdue: number
  complianceScore: number
  upcomingDeadlines: Requirement[]
}
