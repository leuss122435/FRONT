import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Calendar, 
  Users, 
  DollarSign, 
  MapPin, 
  MoreVertical,
  Clock,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'
import { format, formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'
import clsx from 'clsx'

const ProjectCard = ({ project }) => {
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

  const isOverdue = project.endDate && new Date(project.endDate) < new Date()
  const progress = project.progress || 0

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="card-content">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-medium text-gray-900 truncate">
              {project.name}
            </h3>
            <p className="text-sm text-gray-500 mt-1 line-clamp-2">
              {project.description}
            </p>
          </div>
          <div className="ml-4 flex-shrink-0">
            <div className="relative">
              <button className="text-gray-400 hover:text-gray-600">
                <MoreVertical className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Status and Progress */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className={clsx(
              'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
              getStatusColor(project.status)
            )}>
              {getStatusText(project.status)}
            </span>
            <span className="text-sm font-medium text-gray-900">
              {progress}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={clsx('h-2 rounded-full transition-all', getProgressColor(progress))}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Project Details */}
        <div className="mt-4 space-y-2">
          {project.budget && (
            <div className="flex items-center text-sm text-gray-600">
              <DollarSign className="h-4 w-4 mr-2 text-gray-400" />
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
              <MapPin className="h-4 w-4 mr-2 text-gray-400" />
              <span className="truncate">{project.location.address}</span>
            </div>
          )}

          <div className="flex items-center text-sm text-gray-600">
            <Users className="h-4 w-4 mr-2 text-gray-400" />
            <span>{project.team?.length || 0} miembro{(project.team?.length || 0) !== 1 ? 's' : ''}</span>
          </div>

          {project.endDate && (
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="h-4 w-4 mr-2 text-gray-400" />
              <span className={isOverdue ? 'text-red-600' : ''}>
                {format(new Date(project.endDate), 'dd/MM/yyyy', { locale: es })}
                {isOverdue && (
                  <AlertTriangle className="h-4 w-4 inline ml-1" />
                )}
              </span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between">
          <div className="text-xs text-gray-500">
            Creado {formatDistanceToNow(new Date(project.createdAt), { 
              addSuffix: true, 
              locale: es 
            })}
          </div>
          <Link
            to={`/projects/${project._id}`}
            className="text-primary-600 hover:text-primary-500 text-sm font-medium"
          >
            Ver detalles →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard