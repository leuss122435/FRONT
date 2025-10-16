import React from 'react'
import { Link } from 'react-router-dom'
import { 
  CheckCircle, 
  Clock, 
  User, 
  Calendar, 
  AlertTriangle,
  MoreVertical,
  MessageSquare
} from 'lucide-react'
import { format, formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'
import clsx from 'clsx'

const TaskCard = ({ task }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-gray-100 text-gray-800'
      case 'in-progress':
        return 'bg-blue-100 text-blue-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'Pendiente'
      case 'in-progress':
        return 'En progreso'
      case 'completed':
        return 'Completada'
      case 'cancelled':
        return 'Cancelada'
      default:
        return status
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'low':
        return 'text-green-600'
      case 'medium':
        return 'text-yellow-600'
      case 'high':
        return 'text-orange-600'
      case 'urgent':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const getPriorityText = (priority) => {
    switch (priority) {
      case 'low':
        return 'Baja'
      case 'medium':
        return 'Media'
      case 'high':
        return 'Alta'
      case 'urgent':
        return 'Urgente'
      default:
        return priority
    }
  }

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed'
  const isDueSoon = task.dueDate && 
    new Date(task.dueDate) <= new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) && 
    task.status !== 'completed'

  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="card-content">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-medium text-gray-900 truncate">
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                {task.description}
              </p>
            )}
          </div>
          <div className="ml-4 flex-shrink-0">
            <div className="relative">
              <button className="text-gray-400 hover:text-gray-600">
                <MoreVertical className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Status and Priority */}
        <div className="mt-3 flex items-center justify-between">
          <span className={clsx(
            'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
            getStatusColor(task.status)
          )}>
            {getStatusText(task.status)}
          </span>
          <span className={clsx(
            'text-xs font-medium',
            getPriorityColor(task.priority)
          )}>
            {getPriorityText(task.priority)}
          </span>
        </div>

        {/* Task Details */}
        <div className="mt-4 space-y-2">
          {task.assignee && (
            <div className="flex items-center text-sm text-gray-600">
              <User className="h-4 w-4 mr-2 text-gray-400" />
              <span>{task.assignee.name}</span>
            </div>
          )}

          {task.dueDate && (
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="h-4 w-4 mr-2 text-gray-400" />
              <span className={clsx(
                isOverdue ? 'text-red-600' : isDueSoon ? 'text-yellow-600' : ''
              )}>
                {format(new Date(task.dueDate), 'dd/MM/yyyy', { locale: es })}
                {isOverdue && (
                  <AlertTriangle className="h-4 w-4 inline ml-1" />
                )}
              </span>
            </div>
          )}

          {task.project && (
            <div className="flex items-center text-sm text-gray-600">
              <span className="text-gray-400 mr-2">📁</span>
              <span>{task.project.name}</span>
            </div>
          )}

          {task.comments && task.comments.length > 0 && (
            <div className="flex items-center text-sm text-gray-600">
              <MessageSquare className="h-4 w-4 mr-2 text-gray-400" />
              <span>{task.comments.length} comentario{task.comments.length !== 1 ? 's' : ''}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between">
          <div className="text-xs text-gray-500">
            Creada {formatDistanceToNow(new Date(task.createdAt), { 
              addSuffix: true, 
              locale: es 
            })}
          </div>
          <Link
            to={`/tasks/${task._id}`}
            className="text-primary-600 hover:text-primary-500 text-sm font-medium"
          >
            Ver detalles →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default TaskCard