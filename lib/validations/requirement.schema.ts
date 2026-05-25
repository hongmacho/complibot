import { z } from 'zod'

export const createRequirementSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  description: z.string().max(1000).optional(),
  category: z.enum(['legal', 'financial', 'hr', 'safety', 'environmental']),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
  dueDate: z.string().optional(),
  assignee: z.string().max(100).optional(),
  notes: z.string().max(2000).optional(),
})

export const updateRequirementSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(1000).optional(),
  category: z.enum(['legal', 'financial', 'hr', 'safety', 'environmental']).optional(),
  priority: z.enum(['low', 'medium', 'high', 'critical']).optional(),
  status: z.enum(['pending', 'in_progress', 'completed', 'overdue']).optional(),
  dueDate: z.string().optional(),
  assignee: z.string().max(100).optional(),
  notes: z.string().max(2000).optional(),
})

export const updateStatusSchema = z.object({
  status: z.enum(['pending', 'in_progress', 'completed', 'overdue']),
})
