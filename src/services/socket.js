import { io } from 'socket.io-client'
import toast from 'react-hot-toast'

class SocketService {
  constructor() {
    this.socket = null
    this.isConnected = false
    this.listeners = new Map()
  }

  connect(token) {
    if (this.socket?.connected) {
      return this.socket
    }

    this.socket = io('/', {
      auth: {
        token
      },
      transports: ['websocket', 'polling']
    })

    this.socket.on('connect', () => {
      console.log('Socket connected:', this.socket.id)
      this.isConnected = true
    })

    this.socket.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason)
      this.isConnected = false
    })

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error)
      this.isConnected = false
    })

    // Register default event listeners
    this.registerDefaultListeners()

    return this.socket
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
      this.isConnected = false
    }
  }

  registerDefaultListeners() {
    // Task updates
    this.socket?.on('task-updated', (data) => {
      console.log('Task updated:', data)
      this.emit('task-updated', data)
    })

    // Project updates
    this.socket?.on('project-updated', (data) => {
      console.log('Project updated:', data)
      this.emit('project-updated', data)
    })

    // LPS updates
    this.socket?.on('lps-updated', (data) => {
      console.log('LPS updated:', data)
      this.emit('lps-updated', data)
    })

    // Notifications
    this.socket?.on('notification', (notification) => {
      console.log('New notification:', notification)
      toast.success(notification.title, {
        description: notification.body,
        duration: 5000,
      })
      this.emit('notification', notification)
    })

    // General updates
    this.socket?.on('update', (data) => {
      console.log('General update:', data)
      this.emit('update', data)
    })
  }

  // Event subscription system
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set())
    }
    this.listeners.get(event).add(callback)
  }

  off(event, callback) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).delete(callback)
    }
  }

  emit(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => {
        try {
          callback(data)
        } catch (error) {
          console.error('Error in socket listener:', error)
        }
      })
    }
  }

  // Emit events to server
  emitToServer(event, data) {
    if (this.socket?.connected) {
      this.socket.emit(event, data)
    } else {
      console.warn('Socket not connected, cannot emit:', event)
    }
  }

  // Join project room for real-time updates
  joinProject(projectId) {
    this.emitToServer('join-project', { projectId })
  }

  // Leave project room
  leaveProject(projectId) {
    this.emitToServer('leave-project', { projectId })
  }

  // Join user-specific room
  joinUser(userId) {
    this.emitToServer('join-user', { userId })
  }

  // Leave user room
  leaveUser(userId) {
    this.emitToServer('leave-user', { userId })
  }
}

// Create singleton instance
const socketService = new SocketService()

export default socketService