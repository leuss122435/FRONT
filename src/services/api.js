import axios from 'axios'
import toast from 'react-hot-toast'

// Create axios instance
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle token refresh and errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const refreshToken = localStorage.getItem('refreshToken')
        if (refreshToken) {
          const response = await axios.post('/api/auth/refresh', {
            refreshToken
          })
          
          const { accessToken } = response.data
          localStorage.setItem('accessToken', accessToken)
          
          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${accessToken}`
          return api(originalRequest)
        }
      } catch (refreshError) {
        // Refresh failed, redirect to login
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }

    // Handle other errors
    if (error.response?.status >= 500) {
      toast.error('Error del servidor. Inténtalo más tarde.')
    } else if (error.response?.status === 403) {
      toast.error('No tienes permisos para realizar esta acción.')
    } else if (error.response?.status === 404) {
      toast.error('Recurso no encontrado.')
    } else if (error.code === 'NETWORK_ERROR') {
      toast.error('Error de conexión. Verifica tu internet.')
    }

    return Promise.reject(error)
  }
)

// API endpoints
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  refresh: (refreshToken) => api.post('/auth/refresh', { refreshToken }),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/users/me'),
}

export const usersAPI = {
  getUsers: (params) => api.get('/users', { params }),
  createUser: (userData) => api.post('/users', userData),
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/users/${id}`),
}

export const projectsAPI = {
  getProjects: (params) => api.get('/projects', { params }),
  getProject: (id) => api.get(`/projects/${id}`),
  createProject: (projectData) => api.post('/projects', projectData),
  updateProject: (id, projectData) => api.put(`/projects/${id}`, projectData),
  deleteProject: (id) => api.delete(`/projects/${id}`),
}

export const tasksAPI = {
  getTasks: (projectId, params) => api.get(`/projects/${projectId}/tasks`, { params }),
  getTask: (taskId) => api.get(`/tasks/${taskId}`),
  createTask: (projectId, taskData) => api.post(`/projects/${projectId}/tasks`, taskData),
  updateTask: (taskId, taskData) => api.put(`/tasks/${taskId}`, taskData),
  updateTaskStatus: (taskId, status) => api.patch(`/tasks/${taskId}/status`, { status }),
  deleteTask: (taskId) => api.delete(`/tasks/${taskId}`),
  addComment: (taskId, commentData) => api.post(`/tasks/${taskId}/comments`, commentData),
}

export const uploadsAPI = {
  uploadFile: (formData, onProgress) => 
    api.post('/uploads', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: onProgress,
    }),
  getFile: (fileId) => api.get(`/uploads/${fileId}`),
  deleteFile: (fileId) => api.delete(`/uploads/${fileId}`),
}

export const lpsAPI = {
  getWeek: (weekId) => api.get(`/lps/weeks/${weekId}`),
  createCommitment: (weekId, commitmentData) => 
    api.post(`/lps/weeks/${weekId}/commitments`, commitmentData),
  updateCommitment: (commitmentId, commitmentData) => 
    api.patch(`/lps/commitments/${commitmentId}/complete`, commitmentData),
}

export const reportsAPI = {
  getOverview: (params) => api.get('/reports/overview', { params }),
  getProjectReport: (projectId) => api.get(`/reports/project/${projectId}`),
}

export const notificationsAPI = {
  getNotifications: (params) => api.get('/notifications', { params }),
  markAsRead: (notificationId) => api.patch(`/notifications/${notificationId}/read`),
  sendNotification: (notificationData) => api.post('/notifications/send', notificationData),
}

export const activityAPI = {
  getActivityLog: (params) => api.get('/activity-log', { params }),
}

export default api