import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link href="/dashboard" className="text-2xl font-bold text-blue-600">
          Complibot
        </Link>
        <nav className="flex gap-6">
          <Link
            href="/dashboard"
            className="text-gray-600 hover:text-gray-900 font-medium"
          >
            Dashboard
          </Link>
          <Link
            href="/requirements"
            className="text-gray-600 hover:text-gray-900 font-medium"
          >
            Requirements
          </Link>
        </nav>
      </div>
    </header>
  )
}
