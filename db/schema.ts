import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core'

export const requirements = sqliteTable('requirements', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  category: text('category').notNull(),
  priority: text('priority').notNull(),
  status: text('status').notNull().default('pending'),
  dueDate: text('due_date'),
  assignee: text('assignee'),
  notes: text('notes'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
})
