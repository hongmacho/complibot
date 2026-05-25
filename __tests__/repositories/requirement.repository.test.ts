jest.mock('@/db', () => {
  const { createTestDb } = require('../helpers/testDb')
  const { db } = createTestDb()
  return { db, runMigrations: jest.fn() }
})

import { db } from '@/db'
import {
  createRequirement,
  findAllRequirements,
  findRequirementById,
  updateRequirement,
  deleteRequirement,
  getDashboardStats,
} from '@/repositories/requirement.repository'

describe('Requirement Repository', () => {
  beforeEach(() => {
    const rows = db.select().from(require('@/db/schema').requirements).all()
    for (const row of rows) {
      db.delete(require('@/db/schema').requirements)
        .where(
          require('drizzle-orm').eq(
            require('@/db/schema').requirements.id,
            row.id
          )
        )
        .run()
    }
  })

  describe('createRequirement', () => {
    it('creates a requirement with correct fields', () => {
      const req = createRequirement({
        title: 'Test Requirement',
        description: 'Test description',
        category: 'legal',
        priority: 'high',
        dueDate: '2025-12-31',
        assignee: 'John Doe',
        notes: 'Test notes',
      })

      expect(req.title).toBe('Test Requirement')
      expect(req.description).toBe('Test description')
      expect(req.category).toBe('legal')
      expect(req.priority).toBe('high')
      expect(req.dueDate).toBe('2025-12-31')
      expect(req.assignee).toBe('John Doe')
      expect(req.notes).toBe('Test notes')
    })

    it('generates an id', () => {
      const req = createRequirement({
        title: 'Test',
        category: 'legal',
        priority: 'medium',
      })

      expect(req.id).toBeTruthy()
      expect(typeof req.id).toBe('string')
    })

    it('sets status to pending', () => {
      const req = createRequirement({
        title: 'Test',
        category: 'legal',
        priority: 'medium',
      })

      expect(req.status).toBe('pending')
    })

    it('sets createdAt and updatedAt', () => {
      const req = createRequirement({
        title: 'Test',
        category: 'legal',
        priority: 'medium',
      })

      expect(req.createdAt).toBeInstanceOf(Date)
      expect(req.updatedAt).toBeInstanceOf(Date)
    })
  })

  describe('findAllRequirements', () => {
    beforeEach(() => {
      createRequirement({
        title: 'Legal Requirement',
        category: 'legal',
        priority: 'high',
      })
      createRequirement({
        title: 'Financial Requirement',
        category: 'financial',
        priority: 'medium',
      })
      createRequirement({
        title: 'HR Requirement',
        category: 'hr',
        priority: 'low',
      })
    })

    it('returns all requirements', () => {
      const reqs = findAllRequirements()
      expect(reqs).toHaveLength(3)
    })

    it('filters by category', () => {
      const reqs = findAllRequirements({ category: 'legal' })
      expect(reqs).toHaveLength(1)
      expect(reqs[0].category).toBe('legal')
    })

    it('filters by status', () => {
      createRequirement({
        title: 'Completed',
        category: 'legal',
        priority: 'high',
      })
      const req = findRequirementById(
        findAllRequirements()[0].id
      )
      if (req) {
        updateRequirement(req.id, { status: 'completed' })
      }

      const completed = findAllRequirements({ status: 'completed' })
      expect(completed.length).toBeGreaterThanOrEqual(1)
    })

    it('searches by title', () => {
      const reqs = findAllRequirements({ search: 'Legal' })
      expect(reqs).toHaveLength(1)
      expect(reqs[0].title).toContain('Legal')
    })

    it('searches by assignee', () => {
      createRequirement({
        title: 'Test',
        category: 'legal',
        priority: 'medium',
        assignee: 'Jane Smith',
      })

      const reqs = findAllRequirements({ search: 'Jane' })
      expect(reqs.length).toBeGreaterThanOrEqual(1)
    })
  })

  describe('findRequirementById', () => {
    it('returns requirement by id', () => {
      const created = createRequirement({
        title: 'Test',
        category: 'legal',
        priority: 'medium',
      })

      const found = findRequirementById(created.id)
      expect(found).toBeTruthy()
      expect(found?.id).toBe(created.id)
      expect(found?.title).toBe('Test')
    })

    it('returns null for unknown id', () => {
      const found = findRequirementById('unknown-id')
      expect(found).toBeNull()
    })
  })

  describe('updateRequirement', () => {
    it('updates requirement fields', () => {
      const created = createRequirement({
        title: 'Original',
        category: 'legal',
        priority: 'medium',
      })

      const updated = updateRequirement(created.id, {
        title: 'Updated',
        status: 'completed',
      })

      expect(updated).toBeTruthy()
      expect(updated?.title).toBe('Updated')
      expect(updated?.status).toBe('completed')
    })

    it('returns null for unknown id', () => {
      const updated = updateRequirement('unknown-id', { title: 'Test' })
      expect(updated).toBeNull()
    })
  })

  describe('deleteRequirement', () => {
    it('deletes requirement', () => {
      const created = createRequirement({
        title: 'Test',
        category: 'legal',
        priority: 'medium',
      })

      const deleted = deleteRequirement(created.id)
      expect(deleted).toBe(true)

      const found = findRequirementById(created.id)
      expect(found).toBeNull()
    })

    it('returns false for unknown id', () => {
      const deleted = deleteRequirement('unknown-id')
      expect(deleted).toBe(false)
    })
  })

  describe('getDashboardStats', () => {
    it('returns correct counts', () => {
      createRequirement({
        title: 'Test 1',
        category: 'legal',
        priority: 'high',
      })
      createRequirement({
        title: 'Test 2',
        category: 'financial',
        priority: 'medium',
      })

      const stats = getDashboardStats()
      expect(stats.total).toBe(2)
      expect(stats.pending).toBeGreaterThanOrEqual(2)
    })
  })
})
