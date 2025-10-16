import React, { createContext, useContext, useEffect, useState } from 'react'
import { authAPI } from '../services/api'
import socketService from '../services/socket'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Check if user is logged in on app start
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('accessToken')
      if (token) {
        try {
          const response = await authAPI.getProfile()
          setUser(response.data)
          setIsAuthenticated(true)
          
          // Connect to socket with token
          socketService.connect(token)
        } catch (error) {
          console.error('Auth check failed:', error)
          localStorage.removeItem('accessToken')
          localStorage.removeItem('refreshToken')
        }
      }
      setLoading(false)
    }

    initAuth()
  }, [])

  const login = async (credentials) => {
    try {
      setLoading(true)
      const response = await authAPI.login(credentials)
      const { accessToken, refreshToken, user: userData } = response.data

      // Store tokens
      localStorage.setItem('accessToken', accessToken)
      if (refreshToken) {
        localStorage.setItem('refreshToken', refreshToken)
      }

      // Set user state
      setUser(userData)
      setIsAuthenticated(true)

      // Connect to socket
      socketService.connect(accessToken)

      toast.success('¡Bienvenido!')
      return { success: true, user: userData }
    } catch (error) {
      const message = error.response?.data?.message || 'Error al iniciar sesión'
      toast.error(message)
      return { success: false, error: message }
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      await authAPI.logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // Clear local state regardless of API call result
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
      setUser(null)
      setIsAuthenticated(false)
      
      // Disconnect socket
      socketService.disconnect()
      
      toast.success('Sesión cerrada')
    }
  }

  const updateUser = (userData) => {
    setUser(prev => ({ ...prev, ...userData }))
  }

  const hasRole = (role) => {
    return user?.role === role
  }

  const hasAnyRole = (roles) => {
    return roles.includes(user?.role)
  }

  const hasPermission = (permission) => {
    // Define permissions based on roles
    const permissions = {
      admin: ['*'], // Admin has all permissions
      gerente: [
        'projects.create', 'projects.edit', 'projects.delete',
        'tasks.create', 'tasks.edit', 'tasks.delete',
        'users.view', 'reports.view', 'lps.manage'
      ],
      ingeniero: [
        'projects.view', 'projects.edit',
        'tasks.create', 'tasks.edit', 'tasks.complete',
        'uploads.create', 'reports.view', 'lps.participate'
      ],
      operario: [
        'projects.view', 'tasks.view', 'tasks.complete',
        'uploads.create', 'lps.participate'
      ]
    }

    const userPermissions = permissions[user?.role] || []
    return userPermissions.includes('*') || userPermissions.includes(permission)
  }

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    logout,
    updateUser,
    hasRole,
    hasAnyRole,
    hasPermission,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}