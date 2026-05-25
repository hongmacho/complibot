import Link from 'next/link'
import Header from '@/components/layout/Header'
import StatCard from '@/components/dashboard/StatCard'
import StatusBadge from '@/components/requirement/StatusBadge'
import CategoryBadge from '@/components/requirement/CategoryBadge'
import PriorityBadge from '@/components/requirement/PriorityBadge'
import { findAllRequirements } from '@/repositories/requirement.repository'
import type { Requirement } from '@/types'

export default function DashboardPage() {
  const allRequirements = findAllRequirements()
  const now = new Date()
  const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)

  const stats = {
    total: allRequirements.length,
    completed: allRequirements.filter((r) => r.status === 'completed').length,
    pending: allRequirements.filter((r) => r.status === 'pending').length,
    inProgress: allRequirements.filter((r) => r.status === 'in_progress').length,
    overdue: allRequirements.filter(
      (r) => r.status !== 'completed' && r.dueDate && new Date(r.dueDate) < now
    ).length,
  }

  const complianceScore =
    stats.total > 0
      ? Math.round((stats.completed / stats.total) * 100)
      : 100

  const upcomingDeadlines = allRequirements
    .filter(
      (r) =>
        r.dueDate &&
        r.status !== 'completed' &&
        new Date(r.dueDate) >= now &&
        new Date(r.dueDate) <= thirtyDaysFromNow
    )
    .sort((a, b) => {
      const dateA = a.dueDate ? new Date(a.dueDate).getTime() : 0
      const dateB = b.dueDate ? new Date(b.dueDate).getTime() : 0
      return dateA - dateB
    })
    .slice(0, 5)

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <Link
            href="/requirements/new"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700"
          >
            New Requirement
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <StatCard label="Total" value={stats.total} color="blue" />
          <StatCard label="Completed" value={stats.completed} color="green" />
          <StatCard label="Pending" value={stats.pending} color="yellow" />
          <StatCard label="In Progress" value={stats.inProgress} color="blue" />
          <StatCard label="Overdue" value={stats.overdue} color="red" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Compliance Score
            </h2>
            <div className="flex items-center">
              <div className="text-5xl font-bold text-blue-600">
                {complianceScore}%
              </div>
              <p className="text-gray-600 ml-4">
                {stats.completed} of {stats.total} requirements completed
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Upcoming Deadlines
            </h2>
            {upcomingDeadlines.length > 0 ? (
              <ul className="space-y-3">
                {upcomingDeadlines.map((req) => (
                  <li key={req.id} className="text-sm">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium text-gray-900">
                          {req.title}
                        </p>
                        <p className="text-gray-500">
                          Due: {req.dueDate ? new Date(req.dueDate).toLocaleDateString() : 'N/A'}
                        </p>
                      </div>
                      <StatusBadge status={req.status} />
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-600">No upcoming deadlines</p>
            )}
          </div>
        </div>
      </main>
    </>
  )
}
