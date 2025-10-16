import React, { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'
import socketService from '../services/socket'

const SocketContext = createContext()

export const useSocket = () => {
  const context = useContext(SocketContext)
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider')
  }
  return context
}

export const SocketProvider = ({ children }) => {
  const { isAuthenticated, user } = useAuth()
  const [isConnected, setIsConnected] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    if (isAuthenticated && user) {
      // Connect to socket
      socketService.connect(localStorage.getItem('accessToken'))
      
      // Join user-specific room
      socketService.joinUser(user._id)
      
      // Set up connection status listener
      const handleConnect = () => setIsConnected(true)
      const handleDisconnect = () => setIsConnected(false)
      
      socketService.on('connect', handleConnect)
      socketService.on('disconnect', handleDisconnect)
      
      return () => {
        socketService.off('connect', handleConnect)
        socketService.off('disconnect', handleDisconnect)
        socketService.leaveUser(user._id)
      }
    } else {
      socketService.disconnect()
      setIsConnected(false)
    }
  }, [isAuthenticated, user])

  // Listen for notifications
  useEffect(() => {
    const handleNotification = (notification) => {
      setNotifications(prev => [notification, ...prev])
      setUnreadCount(prev => prev + 1)
    }

    socketService.on('notification', handleNotification)
    
    return () => {
      socketService.off('notification', handleNotification)
    }
  }, [])

  const joinProject = (projectId) => {
    socketService.joinProject(projectId)
  }

  const leaveProject = (projectId) => {
    socketService.leaveProject(projectId)
  }

  const subscribeToUpdates = (event, callback) => {
    socketService.on(event, callback)
    return () => socketService.off(event, callback)
  }

  const emitUpdate = (event, data) => {
    socketService.emitToServer(event, data)
  }

  const markNotificationAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId 
          ? { ...notif, read: true }
          : notif
      )
    )
    setUnreadCount(prev => Math.max(0, prev - 1))
  }

  const clearNotifications = () => {
    setNotifications([])
    setUnreadCount(0)
  }

  const value = {
    isConnected,
    notifications,
    unreadCount,
    joinProject,
    leaveProject,
    subscribeToUpdates,
    emitUpdate,
    markNotificationAsRead,
    clearNotifications,
  }

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  )
}