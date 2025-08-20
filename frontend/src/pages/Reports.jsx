import React, { useState } from 'react'
import api from '../api'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function Reports() {
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const [year, setYear] = useState(new Date().getFullYear())
  const [month, setMonth] = useState(new Date().getMonth() + 1)
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(false)
  const [chartData, setChartData] = useState([])

  const fetchReport = async () => {
    if (!user.id) return
    
    try {
      setLoading(true)
      // ✅ FIX: use api.js wrapper instead of api.get
      const { data } = await api.getMonthlyReport(user.id, year, month)
      setReport(data)
      
      // Prepare chart data
      if (data.categories) {
        const chartData = Object.entries(data.categories).map(([name, values]) => ({
          name,
          income: values.income || 0,
          expense: values.expense || 0
        }))
        setChartData(chartData)
      }
    } catch (error) {
      console.error('Error fetching report:', error)
      alert('Failed to load report')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Monthly Reports</h1>
      
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
            <select
              value={year}
              onChange={e => setYear(parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - i).map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Month</label>
            <select
              value={month}
              onChange={e => setMonth(parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                <option key={m} value={m}>
                  {new Date(2000, m - 1, 1).toLocaleString('default', { month: 'long' })}
                </option>
              ))}
            </select>
          </div>
          
          <div className="flex items-end">
            <button
              onClick={fetchReport}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md font-medium transition disabled:opacity-70"
            >
              {loading ? 'Generating...' : 'Generate Report'}
            </button>
          </div>
        </div>
        
        {loading && <div className="text-center py-10">Loading report...</div>}
        
        {report && !loading && (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h3 className="text-sm font-medium text-green-800">Total Income</h3>
                <p className="text-2xl font-bold text-green-600">₹{report.income?.toLocaleString() || 0}</p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <h3 className="text-sm font-medium text-red-800">Total Expense</h3>
                <p className="text-2xl font-bold text-red-600">₹{report.expense?.toLocaleString() || 0}</p>
              </div>
              <div className={`p-4 rounded-lg border ${
                report.net >= 0 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
              }`}>
                <h3 className="text-sm font-medium">Net Balance</h3>
                <p className={`text-2xl font-bold ${
                  report.net >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  ₹{Math.abs(report.net)?.toLocaleString() || 0}
                </p>
              </div>
            </div>
            
            {/* Chart */}
            {chartData.length > 0 && (
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold mb-4">Income vs Expense by Category</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="income" fill="#4ade80" name="Income" />
                      <Bar dataKey="expense" fill="#f87171" name="Expense" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
            
            {/* Category Breakdown */}
            {report.categories && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Category Breakdown</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Income</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Expense</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Net</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {Object.entries(report.categories).map(([category, data]) => (
                        <tr key={category}>
                          <td className="px-4 py-2 whitespace-nowrap font-medium">{category}</td>
                          <td className="px-4 py-2 whitespace-nowrap text-green-600">
                            ₹{data.income?.toLocaleString() || 0}
                          </td>
                          <td className="px-4 py-2 whitespace-nowrap text-red-600">
                            ₹{data.expense?.toLocaleString() || 0}
                          </td>
                          <td className={`px-4 py-2 whitespace-nowrap ${
                            (data.income - data.expense) >= 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            ₹{Math.abs(data.income - data.expense)?.toLocaleString() || 0}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
