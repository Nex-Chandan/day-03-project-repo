import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Static mock data for submissions and transactions
const mockSubmissions = [
  { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+1234567890', product: 'Product A', quantity: 2, amount: 200, status: 'pending', date: '2024-01-15' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+1987654321', product: 'Product B', quantity: 1, amount: 150, status: 'completed', date: '2024-01-14' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', phone: '+1122334455', product: 'Product C', quantity: 3, amount: 300, status: 'pending', date: '2024-01-13' },
];

const mockTransactions = [
  { id: '#TXN001', user: 'John Doe', amount: 200, status: 'success', method: 'Razorpay', date: '2024-01-15 10:30' },
  { id: '#TXN002', user: 'Jane Smith', amount: 150, status: 'success', method: 'Stripe', date: '2024-01-14 14:22' },
  { id: '#TXN003', user: 'Bob Johnson', amount: 300, status: 'failed', method: 'PayPal', date: '2024-01-13 09:15' },
];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('submissions');
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredSubmissions = mockSubmissions.filter(sub => 
    sub.name.toLowerCase().includes(search.toLowerCase()) ||
    sub.email.toLowerCase().includes(search.toLowerCase())
  );

  const filteredTransactions = mockTransactions.filter(tx => 
    tx.user.toLowerCase().includes(search.toLowerCase()) ||
    tx.status.toLowerCase() === filterStatus
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="hidden lg:block lg:w-64 bg-white shadow-sm border-r h-screen fixed lg:static lg:h-auto">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-gray-900">Admin Panel</h2>
        </div>
        <nav className="mt-8">
          <Link to="/admin-dashboard?tab=submissions" className={`block px-6 py-3 text-gray-900 border-l-4 ${activeTab === 'submissions' ? 'bg-blue-50 border-blue-500 font-medium' : 'border-transparent hover:bg-gray-50'}`}>Submissions</Link>
          <Link to="/admin-dashboard?tab=transactions" className={`block px-6 py-3 text-gray-900 border-l-4 ${activeTab === 'transactions' ? 'bg-green-50 border-green-500 font-medium' : 'border-transparent hover:bg-gray-50'}`}>Transactions</Link>
          <a href="/" className="block px-6 py-3 text-gray-900 border-l-4 border-transparent hover:bg-gray-50">Logout</a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage submissions and transactions</p>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
            <div className="flex border-b">
              <button
                onClick={() => setActiveTab('submissions')}
                className={`px-6 py-4 font-medium border-b-2 ${activeTab === 'submissions' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              >
                Form Submissions ({mockSubmissions.length})
              </button>
              <button
                onClick={() => setActiveTab('transactions')}
                className={`ml-8 px-6 py-4 font-medium border-b-2 ${activeTab === 'transactions' ? 'border-green-500 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              >
                Transactions ({mockTransactions.length})
              </button>
            </div>

            {/* Search & Filter */}
            <div className="flex flex-col md:flex-row gap-4 mt-6">
              <input
                type="text"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {activeTab === 'transactions' && (
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="success">Success</option>
                  <option value="failed">Failed</option>
                </select>
              )}
            </div>
          </div>

          {/* Content */}
          {activeTab === 'submissions' ? (
            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Qty</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredSubmissions.map((submission) => (
                      <tr key={submission.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{submission.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{submission.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{submission.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                            {submission.product}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{submission.quantity}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${submission.amount}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            submission.status === 'completed' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {submission.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{submission.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">TXN ID</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Method</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredTransactions.map((transaction) => (
                      <tr key={transaction.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{transaction.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{transaction.user}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">${transaction.amount}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            transaction.status === 'success' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {transaction.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold bg-indigo-100 text-indigo-800 rounded-full">
                            {transaction.method}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{transaction.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

