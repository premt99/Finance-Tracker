import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Accounts() {
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const [accounts, setAccounts] = useState([])
  const [name, setName] = useState('')
  const [type, setType] = useState('BANK')
  const [balance, setBalance] = useState('')
  const [loading, setLoading] = useState(false)

  const load = () => {
    if (!user.id) return
    setLoading(true)
    api.getAccounts(user.id)
      .then(res => setAccounts(res.data))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const add = async (e) => {
    e.preventDefault()
    if (!name || !balance) return
    
    try {
      setLoading(true)
      await api.createAccount({ 
        userId: user.id, 
        name, 
        type, 
        balance: parseFloat(balance) 
      })
      setName('')
      setType('BANK')
      setBalance('')
      load()
    } catch (error) {
      console.error('Error creating account:', error)
      alert('Error creating account')
    } finally {
      setLoading(false)
    }
  }

  const deleteAccount = async (id) => {
    if (!window.confirm('Are you sure you want to delete this account?')) return
    try {
      // ✅ FIX: call axios directly since api.js doesn’t have a wrapper yet
      await api.API.delete(`/accounts/${id}`)
      load()
    } catch (error) {
      console.error('Error deleting account:', error)
      alert('Error deleting account')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Your Accounts</h1>
        <p className="text-gray-600">Total: {accounts.length} accounts</p>
      </div>
      
      {/* Add Account Form */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-4">Add New Account</h2>
        <form onSubmit={add} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Account Name</label>
            <input
              type="text"
              placeholder="e.g. HDFC Bank"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Account Type</label>
            <select
              value={type}
              onChange={e => setType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="BANK">Bank Account</option>
              <option value="WALLET">Digital Wallet</option>
              <option value="CREDIT">Credit Card</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Initial Balance</label>
            <input
              type="number"
              placeholder="0.00"
              value={balance}
              onChange={e => setBalance(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              step="0.01"
              required
            />
          </div>
          
          <div className="flex items-end">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md font-medium transition disabled:opacity-70"
            >
              {loading ? 'Adding...' : 'Add Account'}
            </button>
          </div>
        </form>
      </div>
      
      {/* Accounts List */}
      {loading && accounts.length === 0 ? (
        <div className="text-center py-10">Loading accounts...</div>
      ) : accounts.length === 0 ? (
        <div className="text-center py-10 text-gray-500">No accounts found. Add your first account above.</div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Account</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Balance</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {accounts.map(account => (
                  <tr key={account.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{account.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        account.type === 'BANK' ? 'bg-blue-100 text-blue-800' : 
                        account.type === 'WALLET' ? 'bg-purple-100 text-purple-800' : 
                        'bg-orange-100 text-orange-800'
                      }`}>
                        {account.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-medium">
                      ₹{account.balance.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => deleteAccount(account.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
