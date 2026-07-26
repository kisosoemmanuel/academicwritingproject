import Link from 'next/link'
import { useState } from 'react'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-purple-600">StudyAce - Admin Dashboard</h1>
          <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow mb-8 p-4 flex space-x-4">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'students', label: 'Students' },
            { id: 'writers', label: 'Writers' },
            { id: 'payments', label: 'Payments' },
            { id: 'disputes', label: 'Disputes' },
            { id: 'reports', label: 'Reports' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div>
            <div className="grid grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="text-4xl mb-2">👥</div>
                <p className="text-gray-600">Total Students</p>
                <p className="text-3xl font-bold text-blue-600">0</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="text-4xl mb-2">✍️</div>
                <p className="text-gray-600">Total Writers</p>
                <p className="text-3xl font-bold text-green-600">0</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="text-4xl mb-2">💰</div>
                <p className="text-gray-600">Total Revenue</p>
                <p className="text-3xl font-bold text-purple-600">$0</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="text-4xl mb-2">📊</div>
                <p className="text-gray-600">Completed Orders</p>
                <p className="text-3xl font-bold text-indigo-600">0</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Stats</h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="border-l-4 border-blue-500 pl-4">
                  <p className="text-gray-600">Pending Writer Approvals</p>
                  <p className="text-2xl font-bold">0</p>
                </div>
                <div className="border-l-4 border-red-500 pl-4">
                  <p className="text-gray-600">Open Disputes</p>
                  <p className="text-2xl font-bold">0</p>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4">
                  <p className="text-gray-600">Pending Payouts</p>
                  <p className="text-2xl font-bold">$0</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <p className="text-gray-600">Active Orders</p>
                  <p className="text-2xl font-bold">0</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'students' && (
          <div className="bg-white p-8 rounded-lg shadow">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Manage Students</h2>
              <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Add Student
              </button>
            </div>
            <div className="border border-gray-300 rounded">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Name</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Email</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Joined</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Orders</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-gray-300">
                    <td colSpan="5" className="px-6 py-4 text-center text-gray-600">
                      No students yet
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'writers' && (
          <div className="bg-white p-8 rounded-lg shadow">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Manage Writers</h2>
              <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                Add Writer
              </button>
            </div>
            <div className="border border-gray-300 rounded">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Name</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Email</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Status</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Completed Orders</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-gray-300">
                    <td colSpan="5" className="px-6 py-4 text-center text-gray-600">
                      No writers yet
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'payments' && (
          <div className="bg-white p-8 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Management</h2>
            <div className="border border-gray-300 rounded">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Order ID</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Student</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Amount</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Status</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-gray-300">
                    <td colSpan="5" className="px-6 py-4 text-center text-gray-600">
                      No transactions yet
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'disputes' && (
          <div className="bg-white p-8 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Dispute Resolution</h2>
            <div className="border border-gray-300 rounded">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Dispute ID</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Order</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Status</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Filed Date</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-gray-300">
                    <td colSpan="5" className="px-6 py-4 text-center text-gray-600">
                      No disputes yet
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="bg-white p-8 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Reports & Analytics</h2>
            <div className="grid grid-cols-2 gap-6">
              <button className="p-6 border border-gray-300 rounded-lg hover:shadow-lg transition">
                <p className="text-gray-600 mb-2">📊</p>
                <p className="font-semibold">Revenue Report</p>
              </button>
              <button className="p-6 border border-gray-300 rounded-lg hover:shadow-lg transition">
                <p className="text-gray-600 mb-2">📈</p>
                <p className="font-semibold">Performance Metrics</p>
              </button>
              <button className="p-6 border border-gray-300 rounded-lg hover:shadow-lg transition">
                <p className="text-gray-600 mb-2">👥</p>
                <p className="font-semibold">User Analytics</p>
              </button>
              <button className="p-6 border border-gray-300 rounded-lg hover:shadow-lg transition">
                <p className="text-gray-600 mb-2">💳</p>
                <p className="font-semibold">Commission Report</p>
              </button>
            </div>
          </div>
        )}

        <p className="text-center text-gray-600 mt-12">
          <Link href="/" className="text-purple-500 hover:text-purple-700 underline">
            Back to home
          </Link>
        </p>
      </div>
    </div>
  )
}
