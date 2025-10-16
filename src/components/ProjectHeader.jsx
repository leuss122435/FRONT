import React from 'react'
import { Calendar, Users, DollarSign, MapPin, Clock, CheckCircle } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import clsx from 'clsx'

const ProjectHeader = ({ project }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'planning':
        return 'bg-yellow-100 text-yellow-800'
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'on-hold':
        return 'bg-orange-100 text-orange-800'
      case 'completed':
        return 'bg-blue-100 text-blue-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'planning':
        return 'Planificación'
      case 'active':
        return 'Activo'
      case 'on-hold':
        return 'En pausa'
      case 'completed':
        return 'Completado'
      case 'cancelled':
        return 'Cancelado'
      default:
        return status
    }
  }

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'bg-green-500'
    if (progress >= 60) return 'bg-yellow-500'
    if (progress >= 40) return 'bg-orange-500'
    return 'bg-red-500'
  }

  const progress = project.progress || 0
  const isOverdue = project.endDate && new Date(project.endDate) < new Date()

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Project Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold text-gray-900">
                {project.name}
              </h1>
              <span className={clsx(
                'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium',
                getStatusColor(project.status)
              )}>
                {getStatusText(project.status)}
              </span>
            </div>
            
            <p className="text-gray-600 mb-4">
              {project.description}
            </p>

            {/* Progress */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Progreso del Proyecto
                </span>
                <span className="text-sm font-medium text-gray-900">
                  {progress}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={clsx('h-3 rounded-full transition-all', getProgressColor(progress))}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Project Details */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.budget && (
                <div className="flex items-center text-sm text-gray-600">
                  <DollarSign className="h-5 w-5 mr-2 text-gray-400" />
                  <span className="font-medium">
                    {new Intl.NumberFormat('es-ES', {
                      style: 'currency',
                      currency: 'EUR'
                    }).format(project.budget)}
                  </span>
                </div>
              )}

              {project.location && (
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="h-5 w-5 mr-2 text-gray-400" />
                  <span className="truncate">{project.location.address}</span>
                </div>
              )}

              <div className="flex items-center text-sm text-gray-600">
                <Users className="h-5 w-5 mr-2 text-gray-400" />
                <span>{project.team?.length || 0} miembro{(project.team?.length || 0) !== 1 ? 's' : ''}</span>
              </div>

              {project.startDate && (
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-5 w-5 mr-2 text-gray-400" />
                  <span>
                    Inicio: {format(new Date(project.startDate), 'dd/MM/yyyy', { locale: es })}
                  </span>
                </div>
              )}

              {project.endDate && (
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="h-5 w-5 mr-2 text-gray-400" />
                  <span className={isOverdue ? 'text-red-600' : ''}>
                    Fin: {format(new Date(project.endDate), 'dd/MM/yyyy', { locale: es })}
                    {isOverdue && ' (Vencido)'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Estadísticas Rápidas
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Tareas Completadas</span>
                  <span className="text-sm font-medium text-gray-900">
                    {project.completedTasks || 0}/{project.totalTasks || 0}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Documentos</span>
                  <span className="text-sm font-medium text-gray-900">
                    {project.documentCount || 0}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Última Actividad</span>
                  <span className="text-sm font-medium text-gray-900">
                    {project.lastActivity ? 
                      format(new Date(project.lastActivity), 'dd/MM', { locale: es }) : 
                      'N/A'
                    }
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectHeader