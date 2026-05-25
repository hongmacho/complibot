import { isOverdue, generateId, cn } from '@/lib/utils'

describe('Utils', () => {
  describe('isOverdue', () => {
    it('returns false when dueDate is null', () => {
      expect(isOverdue(null, 'pending')).toBe(false)
    })

    it('returns false when status is completed', () => {
      const pastDate = new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      expect(isOverdue(pastDate, 'completed')).toBe(false)
    })

    it('returns true when dueDate is in the past and status is not completed', () => {
      const pastDate = new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      expect(isOverdue(pastDate, 'pending')).toBe(true)
      expect(isOverdue(pastDate, 'in_progress')).toBe(true)
    })

    it('returns false when dueDate is in the future', () => {
      const futureDate = new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString()
      expect(isOverdue(futureDate, 'pending')).toBe(false)
    })
  })

  describe('generateId', () => {
    it('generates a unique id', () => {
      const id1 = generateId()
      const id2 = generateId()

      expect(id1).not.toBe(id2)
    })

    it('returns a string', () => {
      const id = generateId()
      expect(typeof id).toBe('string')
    })

    it('contains timestamp and random part', () => {
      const id = generateId()
      const parts = id.split('-')
      expect(parts.length).toBe(2)
      expect(Number(parts[0])).toBeGreaterThan(0)
    })
  })

  describe('cn', () => {
    it('merges classnames correctly', () => {
      const result = cn('px-2 py-1', 'px-4 py-2')
      expect(result).toContain('px-4')
      expect(result).toContain('py-2')
    })

    it('handles undefined values', () => {
      const result = cn('px-2', undefined, 'py-1')
      expect(result).toContain('px-2')
      expect(result).toContain('py-1')
    })

    it('removes tailwind conflicts', () => {
      const result = cn('bg-red-500 bg-blue-500')
      expect(result).toContain('bg-blue-500')
      expect(result).not.toContain('bg-red-500')
    })
  })
})
