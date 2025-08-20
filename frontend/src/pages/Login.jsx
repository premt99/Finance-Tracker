import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API, { login as apiLogin, register as apiRegister } from "../api"  // ✅ use exported functions

export default function Login() {
  const [email, setEmail] = useState('arun@example.com')
  const [password, setPassword] = useState('password123')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  // ✅ login using wrapper from api.js
  const handleLogin = async () => {
    setLoading(true)
    try {
      const { data } = await apiLogin({ email, password })
      localStorage.setItem('user', JSON.stringify(data))
      navigate('/dashboard')
    } catch (e) {
      alert('Login failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  // ✅ register using wrapper from api.js
  const handleRegister = async () => {
    const name = prompt('Enter your full name:')
    if (!name) return
    
    try {
      setLoading(true)
      await apiRegister({ name, email, password })
      alert('Registration successful! Please login with your credentials.')
    } catch (e) { 
      alert('Registration failed. Please try again.') 
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
        <p className="text-gray-600 mb-6">Sign in to your account</p>
        
        <div className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <button 
            onClick={handleLogin} 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition disabled:opacity-70"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
          
          <div className="relative flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink mx-4 text-gray-500">OR</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>
          
          <button 
            onClick={handleRegister} 
            className="w-full border border-blue-600 text-blue-600 hover:bg-blue-50 py-2 px-4 rounded-lg font-medium transition disabled:opacity-70"
            disabled={loading}
          >
            Create New Account
          </button>
        </div>
      </div>
    </div>
  )
}
