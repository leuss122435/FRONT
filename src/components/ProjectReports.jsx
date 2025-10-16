import React from 'react'
import { BarChart3, TrendingUp, DollarSign, Clock, CheckCircle } from 'lucide-react'
import ProjectChart from './ProjectChart'

const ProjectReports = ({ project }) => {
  const stats = {
    totalTasks: project.totalTasks || 0,
    completedTasks: project.completedTasks || 0,
    budget: project.budget || 0,
    spent: project.spent || 0,
    progress: project.progress || 0,
    daysRemaining: project.daysRemaining || 0,
    teamSize: project.team?.length || 0
  }

  const budgetUtilization = stats.budget > 0 ? (stats.spent / stats.budget) * 100 : 0
  const taskCompletion = stats.totalTasks > 0 ? (stats.completedTasks / stats.totalTasks) * 100 : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-medium text-gray-900">
            Reportes del Proyecto
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Análisis detallado y métricas de rendimiento
          </p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card">
          <div className="card-content">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Progreso General
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {stats.progress}%
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-content">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <BarChart3 className="h-8 w-8 text-blue-500" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Tareas Completadas
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {stats.completedTasks}/{stats.totalTasks}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-content">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <DollarSign className="h-8 w-8 text-yellow-500" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Presupuesto Utilizado
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {budgetUtilization.toFixed(1)}%
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-content">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Clock className="h-8 w-8 text-purple-500" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Días Restantes
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {stats.daysRemaining}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Progress Chart */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900">
              Progreso del Proyecto
            </h3>
          </div>
          <div className="card-content">
            <ProjectChart data={project.progressHistory || []} />
          </div>
        </div>

        {/* Budget Chart */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900">
              Análisis de Presupuesto
            </h3>
          </div>
          <div className="card-content">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Presupuesto Total</span>
                <span className="text-sm font-medium text-gray-900">
                  {new Intl.NumberFormat('es-ES', {
                    style: 'currency',
                    currency: 'EUR'
                  }).format(stats.budget)}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-yellow-500 h-2 rounded-full transition-all"
                  style={{ width: `${Math.min(budgetUtilization, 100)}%` }}
                />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Gastado</span>
                <span className="text-sm font-medium text-gray-900">
                  {new Intl.NumberFormat('es-ES', {
                    style: 'currency',
                    currency: 'EUR'
                  }).format(stats.spent)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Restante</span>
                <span className="text-sm font-medium text-gray-900">
                  {new Intl.NumberFormat('es-ES', {
                    style: 'currency',
                    currency: 'EUR'
                  }).format(stats.budget - stats.spent)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Task Completion Chart */}
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-medium text-gray-900">
            Completado de Tareas
          </h3>
        </div>
        <div className="card-content">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">Tareas Completadas</span>
              <span className="text-sm font-medium text-gray-900">
                {taskCompletion.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-500 h-3 rounded-full transition-all"
                style={{ width: `${taskCompletion}%` }}
              />
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-green-600">{stats.completedTasks}</p>
                <p className="text-sm text-gray-500">Completadas</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-400">{stats.totalTasks - stats.completedTasks}</p>
                <p className="text-sm text-gray-500">Pendientes</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Performance */}
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-medium text-gray-900">
            Rendimiento del Equipo
          </h3>
        </div>
        <div className="card-content">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{stats.teamSize}</p>
              <p className="text-sm text-gray-500">Miembros del Equipo</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                {stats.totalTasks > 0 ? Math.round(stats.completedTasks / stats.teamSize) : 0}
              </p>
              <p className="text-sm text-gray-500">Tareas por Miembro</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">
                {stats.daysRemaining > 0 ? Math.round(stats.totalTasks / stats.daysRemaining) : 0}
              </p>
              <p className="text-sm text-gray-500">Tareas por Día</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectReports