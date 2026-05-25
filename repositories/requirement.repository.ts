import { eq, and, like, or } from 'drizzle-orm'
import { db } from '@/db'
import { requirements } from '@/db/schema'
import { generateId } from '@/lib/utils'
import type { Category, Priority, Status, Requirement } from '@/types'

type Row = typeof requirements.$inferSelect
type CreateInput = {
  title: string
  description?: string
  category: Category
  priority: Priority
  dueDate?: string
  assignee?: string
  notes?: string
}
type UpdateInput = {
  title?: string
  description?: string
  category?: Category
  priority?: Priority
  status?: Status
  dueDate?: string
  assignee?: string
  notes?: string
}

function toRequirement(row: Row): Requirement {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category as Category,
    priority: row.priority as Priority,
    status: row.status as Status,
    dueDate: row.dueDate,
    assignee: row.assignee,
    notes: row.notes,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
}

export function findAllRequirements(filters?: {
  category?: Category
  status?: Status
  search?: string
}): Requirement[] {
  const conditions = []
  if (filters?.category) conditions.push(eq(requirements.category, filters.category))
  if (filters?.status) conditions.push(eq(requirements.status, filters.status))
  if (filters?.search) {
    const q = `%${filters.search}%`
    conditions.push(
      or(
        like(requirements.title, q),
        like(requirements.assignee, q)
      )
    )
  }
  const rows =
    conditions.length > 0
      ? db
          .select()
          .from(requirements)
          .where(and(...conditions))
          .all()
      : db.select().from(requirements).all()
  return rows.map(toRequirement)
}

export function findRequirementById(id: string): Requirement | null {
  const row = db
    .select()
    .from(requirements)
    .where(eq(requirements.id, id))
    .get()
  return row ? toRequirement(row) : null
}

export function createRequirement(data: CreateInput): Requirement {
  const now = new Date()
  const row = db
    .insert(requirements)
    .values({
      id: generateId(),
      title: data.title,
      description: data.description ?? null,
      category: data.category,
      priority: data.priority,
      status: 'pending',
      dueDate: data.dueDate ?? null,
      assignee: data.assignee ?? null,
      notes: data.notes ?? null,
      createdAt: now,
      updatedAt: now,
    })
    .returning()
    .get()
  return toRequirement(row)
}

export function updateRequirement(
  id: string,
  data: UpdateInput
): Requirement | null {
  const existing = db
    .select()
    .from(requirements)
    .where(eq(requirements.id, id))
    .get()
  if (!existing) return null
  const row = db
    .update(requirements)
    .set({
      ...(data.title !== undefined && { title: data.title }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.category !== undefined && { category: data.category }),
      ...(data.priority !== undefined && { priority: data.priority }),
      ...(data.status !== undefined && { status: data.status }),
      ...(data.dueDate !== undefined && { dueDate: data.dueDate }),
      ...(data.assignee !== undefined && { assignee: data.assignee }),
      ...(data.notes !== undefined && { notes: data.notes }),
      updatedAt: new Date(),
    })
    .where(eq(requirements.id, id))
    .returning()
    .get()
  return row ? toRequirement(row) : null
}

export function deleteRequirement(id: string): boolean {
  const existing = db
    .select()
    .from(requirements)
    .where(eq(requirements.id, id))
    .get()
  if (!existing) return false
  db.delete(requirements).where(eq(requirements.id, id)).run()
  return true
}

export function getDashboardStats(): {
  total: number
  completed: number
  pending: number
  inProgress: number
  overdue: number
} {
  const all = db.select().from(requirements).all()
  const now = new Date()
  let completed = 0,
    pending = 0,
    inProgress = 0,
    overdue = 0
  for (const r of all) {
    if (r.status === 'completed') completed++
    else if (r.status === 'pending') pending++
    else if (r.status === 'in_progress') inProgress++
    else if (r.status === 'overdue') overdue++
    if (r.status !== 'completed' && r.dueDate && new Date(r.dueDate) < now)
      overdue++
  }
  return { total: all.length, completed, pending, inProgress, overdue }
}
