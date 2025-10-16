import React, { useState } from 'react'
import { CheckCircle, Clock, User, Calendar, FileText, Edit, Trash2 } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

const CommitmentCard = ({ commitment, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [isCompleting, setIsCompleting] = useState(false)

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'overdue':
        return 'bg-red-100 text-red-800 border-red-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'in-progress':
        return <Clock className="h-5 w-5 text-blue-600" />
      case 'overdue':
        return <Clock className="h-5 w-5 text-red-600" />
      default:
        return <Clock className="h-5 w-5 text-yellow-600" />
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Completado'
      case 'in-progress':
        return 'En Progreso'
      case 'pending':
        return 'Pendiente'
      case 'overdue':
        return 'Vencido'
      default:
        return status
    }
  }

  const handleStatusChange = async (newStatus) => {
    setIsCompleting(true)
    try {
      // Here you would call the API to update the commitment status
      // await lpsAPI.updateCommitment(commitment._id, { status: newStatus })
      console.log('Updating commitment status:', newStatus)
      onUpdate?.()
    } catch (error) {
      console.error('Error updating commitment:', error)
    } finally {
      setIsCompleting(false)
    }
  }

  const isOverdue = commitment.dueDate && new Date(commitment.dueDate) < new Date() && commitment.status !== 'completed'

  return (
    <div className={`border rounded-lg p-4 ${getStatusColor(commitment.status)}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          {getStatusIcon(commitment.status)}
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-medium text-gray-900">
              {commitment.task?.title || 'Tarea sin título'}
            </h4>
            <p className="text-sm text-gray-600 mt-1">
              {commitment.plannedWork}
            </p>
            
            {/* Owner and Date */}
            <div className="mt-2 flex items-center space-x-4 text-xs text-gray-500">
              <div className="flex items-center">
                <User className="h-3 w-3 mr-1" />
                <span>{commitment.owner?.name || 'Sin asignar'}</span>
              </div>
              {commitment.plannedDate && (
                <div className="flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  <span>
                    {format(new Date(commitment.plannedDate), 'dd/MM/yyyy', { locale: es })}
                  </span>
                </div>
              )}
            </div>

            {/* Notes */}
            {commitment.notes && (
              <p className="text-xs text-gray-600 mt-2 italic">
                "{commitment.notes}"
              </p>
            )}

            {/* Evidence Files */}
            {commitment.evidenceFileIds && commitment.evidenceFileIds.length > 0 && (
              <div className="mt-2 flex items-center text-xs text-gray-500">
                <FileText className="h-3 w-3 mr-1" />
                <span>{commitment.evidenceFileIds.length} evidencia{commitment.evidenceFileIds.length !== 1 ? 's' : ''}</span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-1">
          {commitment.status !== 'completed' && (
            <button
              onClick={() => handleStatusChange('completed')}
              disabled={isCompleting}
              className="p-1 text-green-600 hover:text-green-700 hover:bg-green-100 rounded"
              title="Marcar como completado"
            >
              <CheckCircle className="h-4 w-4" />
            </button>
          )}
          
          <button
            onClick={() => setIsEditing(true)}
            className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded"
            title="Editar"
          >
            <Edit className="h-4 w-4" />
          </button>
          
          <button
            className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-100 rounded"
            title="Eliminar"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Status Badge */}
      <div className="mt-3 flex items-center justify-between">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(commitment.status)}`}>
          {getStatusText(commitment.status)}
          {isOverdue && (
            <span className="ml-1 text-red-600">⚠️</span>
          )}
        </span>

        {/* Progress Indicator */}
        {commitment.status === 'in-progress' && (
          <div className="flex items-center text-xs text-gray-500">
            <Clock className="h-3 w-3 mr-1" />
            <span>En progreso</span>
          </div>
        )}
      </div>

      {/* Completion Actions */}
      {commitment.status === 'completed' && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>
              Completado el {format(new Date(commitment.completedAt || new Date()), 'dd/MM/yyyy HH:mm', { locale: es })}
            </span>
            <button
              onClick={() => handleStatusChange('pending')}
              className="text-blue-600 hover:text-blue-700"
            >
              Reabrir
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default CommitmentCard