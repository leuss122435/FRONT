import React, { useState, useEffect } from 'react'
import { useQuery } from 'react-query'
import { 
  FolderOpen, 
  CheckSquare, 
  Users, 
  TrendingUp, 
  AlertTriangle,
  Calendar,
  DollarSign
} from 'lucide-react'
import { reportsAPI } from '../services/api'
import { useSocket } from '../context/SocketContext'
import LoadingSpinner from '../components/LoadingSpinner'
import KPICard from '../components/KPICard'
import ProjectChart from '../components/ProjectChart'
import RecentActivity from '../components/RecentActivity'
import QuickActions from '../components/QuickActions'

const Dashboard = () => {
  const { subscribeToUpdates } = useSocket()
  const [timeRange, setTimeRange] = useState('month')

  // Fetch dashboard data
  const { data: dashboardData, isLoading, refetch } = useQuery(
    ['dashboard', timeRange],
    () => reportsAPI.getOverview({ range: timeRange }),
    {
      refetchInterval: 30000, // Refetch every 30 seconds
    }
  )

  // Subscribe to real-time updates
  useEffect(() => {
    const unsubscribe = subscribeToUpdates('update', () => {
      refetch()
    })

    return unsubscribe
  }, [subscribeToUpdates, refetch])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  const stats = dashboardData?.data || {}

  const kpiCards = [
    {
      title: 'Proyectos Activos',
      value: stats.activeProjects || 0,
      total: stats.totalProjects || 0,
      icon: FolderOpen,
      color: 'blue',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Tareas Completadas',
      value: stats.completedTasks || 0,
      total: stats.totalTasks || 0,
      icon: CheckSquare,
      color: 'green',
      change: '+8%',
      changeType: 'positive'
    },
    {
      title: 'PPC Promedio',
      value: `${stats.avgPpc || 0}%`,
      icon: TrendingUp,
      color: 'purple',
      change: '+5%',
      changeType: 'positive'
    },
    {
      title: 'Usuarios Activos',
      value: stats.activeUsers || 0,
      icon: Users,
      color: 'orange',
      change: '+3%',
      changeType: 'positive'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Dashboard
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Resumen general de proyectos y actividades
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input w-auto"
          >
            <option value="week">Esta semana</option>
            <option value="month">Este mes</option>
            <option value="quarter">Este trimestre</option>
            <option value="year">Este año</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((card, index) => (
          <KPICard key={index} {...card} />
        ))}
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Project Progress Chart */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900">
              Progreso de Proyectos
            </h3>
          </div>
          <div className="card-content">
            <ProjectChart data={stats.projectProgress || []} />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900">
              Actividad Reciente
            </h3>
          </div>
          <div className="card-content">
            <RecentActivity activities={stats.recentActivity || []} />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-medium text-gray-900">
            Acciones Rápidas
          </h3>
        </div>
        <div className="card-content">
          <QuickActions />
        </div>
      </div>

      {/* Alerts and Notifications */}
      {(stats.alerts || []).length > 0 && (
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <AlertTriangle className="h-5 w-5 text-yellow-500 mr-2" />
              Alertas y Notificaciones
            </h3>
          </div>
          <div className="card-content">
            <div className="space-y-3">
              {stats.alerts.map((alert, index) => (
                <div
                  key={index}
                  className="flex items-start p-3 bg-yellow-50 border border-yellow-200 rounded-md"
                >
                  <AlertTriangle className="h-5 w-5 text-yellow-400 mt-0.5 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-yellow-800">
                      {alert.title}
                    </p>
                    <p className="text-sm text-yellow-700 mt-1">
                      {alert.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard