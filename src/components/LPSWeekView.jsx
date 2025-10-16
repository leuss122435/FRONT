import React from 'react'
import { Calendar, Users, CheckCircle, Clock, AlertTriangle } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

const LPSWeekView = ({ week, commitments, onCommitmentUpdate }) => {
  if (!week) {
    return (
      <div className="text-center py-8">
        <Calendar className="h-12 w-12 mx-auto text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">
          No hay datos de la semana
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Selecciona una semana para ver la planificación LPS.
        </p>
      </div>
    )
  }

  const weekDays = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
  const commitmentsByDay = {}

  // Organizar compromisos por día
  commitments.forEach(commitment => {
    const day = new Date(commitment.plannedDate).getDay()
    const dayName = weekDays[day === 0 ? 6 : day - 1] // Ajustar para que lunes sea 0
    
    if (!commitmentsByDay[dayName]) {
      commitmentsByDay[dayName] = []
    }
    commitmentsByDay[dayName].push(commitment)
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'in-progress':
        return 'bg-blue-100 text-blue-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'overdue':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'in-progress':
        return <Clock className="h-4 w-4 text-blue-600" />
      case 'overdue':
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-yellow-600" />
    }
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="text-lg font-medium text-gray-900">
          Planificación Semanal - {format(new Date(week.startDate), 'dd/MM/yyyy', { locale: es })} a {format(new Date(week.endDate), 'dd/MM/yyyy', { locale: es })}
        </h3>
      </div>
      <div className="card-content">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-7">
          {weekDays.map((day) => (
            <div key={day} className="space-y-2">
              <h4 className="text-sm font-medium text-gray-900 text-center py-2 bg-gray-50 rounded-md">
                {day}
              </h4>
              <div className="space-y-2 min-h-[200px]">
                {commitmentsByDay[day]?.map((commitment) => (
                  <div
                    key={commitment._id}
                    className={`p-2 rounded-md border-l-4 ${
                      commitment.status === 'completed' ? 'border-green-500 bg-green-50' :
                      commitment.status === 'in-progress' ? 'border-blue-500 bg-blue-50' :
                      commitment.status === 'overdue' ? 'border-red-500 bg-red-50' :
                      'border-yellow-500 bg-yellow-50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {commitment.task?.title || 'Tarea sin título'}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {commitment.owner?.name || 'Sin asignar'}
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          {commitment.plannedWork}
                        </p>
                      </div>
                      <div className="flex-shrink-0 ml-2">
                        {getStatusIcon(commitment.status)}
                      </div>
                    </div>
                    
                    <div className="mt-2 flex items-center justify-between">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(commitment.status)}`}>
                        {commitment.status === 'completed' ? 'Completado' :
                         commitment.status === 'in-progress' ? 'En Progreso' :
                         commitment.status === 'overdue' ? 'Vencido' :
                         'Pendiente'}
                      </span>
                      
                      {commitment.evidenceFileIds && commitment.evidenceFileIds.length > 0 && (
                        <span className="text-xs text-gray-500">
                          📎 {commitment.evidenceFileIds.length}
                        </span>
                      )}
                    </div>
                  </div>
                )) || (
                  <div className="text-center py-4 text-gray-400">
                    <Calendar className="h-6 w-6 mx-auto mb-2" />
                    <p className="text-xs">Sin compromisos</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Week Summary */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                {commitments.filter(c => c.status === 'completed').length}
              </p>
              <p className="text-sm text-gray-500">Completados</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">
                {commitments.filter(c => c.status === 'in-progress').length}
              </p>
              <p className="text-sm text-gray-500">En Progreso</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-600">
                {commitments.filter(c => c.status === 'pending').length}
              </p>
              <p className="text-sm text-gray-500">Pendientes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LPSWeekView