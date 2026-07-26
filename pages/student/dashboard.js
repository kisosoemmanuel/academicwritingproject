import Link from 'next/link'

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-indigo-600">StudyAce - Student Dashboard</h1>
          <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-4xl mb-2">📝</div>
            <p className="text-gray-600">Active Orders</p>
            <p className="text-3xl font-bold text-blue-600">0</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-4xl mb-2">✅</div>
            <p className="text-gray-600">Completed</p>
            <p className="text-3xl font-bold text-green-600">0</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-4xl mb-2">💰</div>
            <p className="text-gray-600">Total Spent</p>
            <p className="text-3xl font-bold text-indigo-600">$0</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-4xl mb-2">⭐</div>
            <p className="text-gray-600">Rating</p>
            <p className="text-3xl font-bold text-yellow-600">-</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition">
                Upload New Assignment
              </button>
              <button className="w-full bg-indigo-500 text-white py-2 rounded hover:bg-indigo-600 transition">
                Browse Writers
              </button>
              <button className="w-full bg-gray-500 text-white py-2 rounded hover:bg-gray-600 transition">
                View My Orders
              </button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Account Settings</h2>
            <div className="space-y-3">
              <button className="w-full border border-gray-300 text-gray-700 py-2 rounded hover:bg-gray-50 transition">
                Edit Profile
              </button>
              <button className="w-full border border-gray-300 text-gray-700 py-2 rounded hover:bg-gray-50 transition">
                Payment Methods
              </button>
              <button className="w-full border border-gray-300 text-gray-700 py-2 rounded hover:bg-gray-50 transition">
                Notifications
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-gray-600 mt-12">
          <Link href="/" className="text-blue-500 hover:text-blue-700 underline">
            Back to home
          </Link>
        </p>
      </div>
    </div>
  )
}
