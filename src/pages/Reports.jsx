import React, { useState } from 'react'
import { useQuery } from 'react-query'
import { BarChart3, Download, Calendar, TrendingUp } from 'lucide-react'
import { reportsAPI } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import ReportCard from '../components/ReportCard'
import ProjectChart from '../components/ProjectChart'
import CostChart from '../components/CostChart'
import ProductivityChart from '../components/ProductivityChart'

const Reports = () => {
  const [timeRange, setTimeRange] = useState('month')
  const [selectedProject, setSelectedProject] = useState('all')

  // Fetch reports data
  const { data: reportsData, isLoading, error } = useQuery(
    ['reports', timeRange, selectedProject],
    () => reportsAPI.getOverview({
      range: timeRange,
      projectId: selectedProject !== 'all' ? selectedProject : undefined
    }),
    {
      keepPreviousData: true
    }
  )

  const reports = reportsData?.data || {}

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Error al cargar los reportes</p>
      </div>
    )
  }

  const reportCards = [
    {
      title: 'Proyectos Activos',
      value: reports.activeProjects || 0,
      total: reports.totalProjects || 0,
      icon: BarChart3,
      color: 'blue',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'PPC Promedio',
      value: `${reports.avgPpc || 0}%`,
      icon: TrendingUp,
      color: 'green',
      change: '+5%',
      changeType: 'positive'
    },
    {
      title: 'Costo Total',
      value: new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'EUR'
      }).format(reports.totalCost || 0),
      icon: BarChart3,
      color: 'purple',
      change: '+8%',
      changeType: 'positive'
    },
    {
      title: 'Tareas Completadas',
      value: reports.completedTasks || 0,
      total: reports.totalTasks || 0,
      icon: BarChart3,
      color: 'orange',
      change: '+15%',
      changeType: 'positive'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Reportes y Análisis
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Análisis detallado de proyectos y rendimiento
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4 space-x-2">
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
          <button className="btn btn-outline btn-md">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {reportCards.map((card, index) => (
          <ReportCard key={index} {...card} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Project Progress Chart */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900">
              Progreso de Proyectos
            </h3>
          </div>
          <div className="card-content">
            <ProjectChart data={reports.projectProgress || []} />
          </div>
        </div>

        {/* Cost Analysis Chart */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900">
              Análisis de Costos
            </h3>
          </div>
          <div className="card-content">
            <CostChart data={reports.costAnalysis || []} />
          </div>
        </div>
      </div>

      {/* Productivity Chart */}
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-medium text-gray-900">
            Productividad del Equipo
          </h3>
        </div>
        <div className="card-content">
          <ProductivityChart data={reports.productivityData || []} />
        </div>
      </div>

      {/* Detailed Reports */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900">
              Proyectos por Estado
            </h3>
          </div>
          <div className="card-content">
            <div className="space-y-3">
              {reports.projectsByStatus?.map((status, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900">
                    {status.name}
                  </span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full"
                        style={{ width: `${(status.count / reports.totalProjects) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-500 w-8">
                      {status.count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900">
              Tareas por Prioridad
            </h3>
          </div>
          <div className="card-content">
            <div className="space-y-3">
              {reports.tasksByPriority?.map((priority, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900">
                    {priority.name}
                  </span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full"
                        style={{ width: `${(priority.count / reports.totalTasks) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-500 w-8">
                      {priority.count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reports