'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Suspense } from 'react'
import Header from '@/components/layout/Header'
import StatusBadge from '@/components/requirement/StatusBadge'
import CategoryBadge from '@/components/requirement/CategoryBadge'
import PriorityBadge from '@/components/requirement/PriorityBadge'
import { CATEGORIES, STATUSES } from '@/lib/utils'
import type { Requirement, Category, Status } from '@/types'

function RequirementsContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [requirements, setRequirements] = useState<Requirement[]>([])
  const [loading, setLoading] = useState(true)

  const category = (searchParams.get('category') as Category) || undefined
  const status = (searchParams.get('status') as Status) || undefined
  const search = searchParams.get('search') || ''

  useEffect(() => {
    const fetchRequirements = async () => {
      try {
        const params = new URLSearchParams()
        if (category) params.append('category', category)
        if (status) params.append('status', status)
        if (search) params.append('search', search)

        const response = await fetch(`/api/requirements?${params}`)
        if (response.ok) {
          const data = await response.json()
          setRequirements(data)
        }
      } catch (error) {
        console.error('Failed to fetch requirements:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchRequirements()
  }, [category, status, search])

  const handleFilterChange = (
    key: 'category' | 'status',
    value: string
  ) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/requirements?${params.toString()}`)
  }

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const params = new URLSearchParams(searchParams.toString())
    if (e.target.value) {
      params.set('search', e.target.value)
    } else {
      params.delete('search')
    }
    router.push(`/requirements?${params.toString()}`)
  }

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Requirements</h1>
          <Link
            href="/requirements/new"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700"
          >
            New Requirement
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <input
                type="text"
                placeholder="Search by title or assignee"
                value={search}
                onChange={handleSearchChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={category || ''}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={status || ''}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Statuses</option>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s
                      .split('_')
                      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                      .join(' ')}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <p className="text-gray-600">Loading...</p>
        ) : requirements.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {requirements.map((req) => (
              <Link
                key={req.id}
                href={`/requirements/${req.id}/edit`}
                className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow block"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {req.title}
                    </h3>
                    {req.description && (
                      <p className="text-gray-600 text-sm mb-3">
                        {req.description}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-2">
                      <CategoryBadge category={req.category} />
                      <PriorityBadge priority={req.priority} />
                      <StatusBadge status={req.status} />
                      {req.dueDate && (
                        <span className="text-sm text-gray-600">
                          Due: {new Date(req.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                  {req.assignee && (
                    <div className="text-right ml-4">
                      <p className="text-sm text-gray-600">Assigned to</p>
                      <p className="font-medium text-gray-900">
                        {req.assignee}
                      </p>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-gray-600">No requirements found</p>
          </div>
        )}
      </main>
    </>
  )
}

export default function RequirementsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RequirementsContent />
    </Suspense>
  )
}
