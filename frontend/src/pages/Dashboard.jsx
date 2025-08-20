import React, { useEffect, useState } from 'react'
import { getAccounts, getRecentTransactions, getMonthlyReport } from '../api'

export default function Dashboard() {
  const [accounts, setAccounts] = useState([])
  const [recent, setRecent] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({})
  const user = JSON.parse(localStorage.getItem('user') || '{}')
useEffect(() => {
  if (!user.id) return;

  const fetchData = async () => {
    try {
      setLoading(true);
      const [accountsRes, recentRes, reportRes] = await Promise.all([
        getAccounts(user.id),
        getRecentTransactions(user.id),
        getMonthlyReport(user.id, new Date().getFullYear(), new Date().getMonth() + 1)
      ]);

      setAccounts(accountsRes.data || []);
      setRecent(recentRes.data || []);
      setStats({
        totalBalance: (accountsRes.data || []).reduce((sum, acc) => sum + acc.balance, 0),
        monthIncome: reportRes.data?.income || 0,
        monthExpense: reportRes.data?.expense || 0
      });
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);


  if (loading) return <div className="text-center py-10">Loading...</div>

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Welcome back, {user.name}</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-gray-500">Total Balance</h3>
          <p className="text-2xl font-bold">₹{stats.totalBalance?.toLocaleString() || 0}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-gray-500">This Month Income</h3>
          <p className="text-2xl font-bold text-green-600">₹{stats.monthIncome?.toLocaleString() || 0}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-gray-500">This Month Expense</h3>
          <p className="text-2xl font-bold text-red-600">₹{stats.monthExpense?.toLocaleString() || 0}</p>
        </div>
      </div>

      {/* Accounts Section */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Your Accounts</h2>
          <a href="/accounts" className="text-blue-600 hover:underline">View All</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {accounts.slice(0, 3).map(account => (
            <div key={account.id} className="border rounded-lg p-4 hover:shadow-md transition">
              <div className="flex justify-between">
                <h3 className="font-medium">{account.name}</h3>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  account.type === 'BANK' ? 'bg-blue-100 text-blue-800' : 
                  account.type === 'WALLET' ? 'bg-purple-100 text-purple-800' : 
                  'bg-orange-100 text-orange-800'
                }`}>
                  {account.type}
                </span>
              </div>
              <p className="text-2xl font-bold mt-2">₹{account.balance.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Recent Transactions</h2>
          <a href="/transactions" className="text-blue-600 hover:underline">View All</a>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recent.map(transaction => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className={`px-4 py-2 whitespace-nowrap ${transaction.income ? 'text-green-600' : 'text-red-600'}`}>
                    {transaction.income ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap">{transaction.category}</td>
                  <td className="px-4 py-2 whitespace-nowrap">{new Date(transaction.date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
