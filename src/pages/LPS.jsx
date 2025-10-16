import React, { useState } from 'react'
import { useQuery } from 'react-query'
import { Calendar, Plus, Users, CheckCircle, Clock } from 'lucide-react'
import { lpsAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'
import WeekSelector from '../components/WeekSelector'
import LPSWeekView from '../components/LPSWeekView'
import CommitmentCard from '../components/CommitmentCard'

const LPS = () => {
  const { hasPermission } = useAuth()
  const [selectedWeek, setSelectedWeek] = useState(new Date())
  const [showNewCommitment, setShowNewCommitment] = useState(false)

  // Get current week ID (you might need to adjust this based on your backend)
  const currentWeekId = selectedWeek.toISOString().split('T')[0]

  // Fetch LPS week data
  const { data: weekData, isLoading, error, refetch } = useQuery(
    ['lps-week', currentWeekId],
    () => lpsAPI.getWeek(currentWeekId),
    {
      enabled: !!currentWeekId
    }
  )

  const week = weekData?.data
  const commitments = week?.commitments || []
  const ppc = week?.ppc || 0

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
        <p className="text-red-600">Error al cargar la planificación LPS</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Last Planner System
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Planificación colaborativa semanal
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4 space-x-2">
          <WeekSelector
            selectedWeek={selectedWeek}
            onWeekChange={setSelectedWeek}
          />
          {hasPermission('lps.manage') && (
            <button
              onClick={() => setShowNewCommitment(true)}
              className="btn btn-primary btn-md"
            >
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Compromiso
            </button>
          )}
        </div>
      </div>

      {/* PPC Card */}
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Porcentaje de Plan Cumplido (PPC)
                </dt>
                <dd className="flex items-baseline">
                  <div className="text-2xl font-semibold text-gray-900">
                    {ppc}%
                  </div>
                  <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                    ppc >= 80 ? 'text-green-600' : ppc >= 60 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {ppc >= 80 ? 'Excelente' : ppc >= 60 ? 'Bueno' : 'Necesita mejora'}
                  </div>
                </dd>
              </dl>
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  ppc >= 80 ? 'bg-green-500' : ppc >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${ppc}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Week View */}
      <LPSWeekView
        week={week}
        commitments={commitments}
        onCommitmentUpdate={refetch}
      />

      {/* Commitments List */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Compromisos de la Semana
          </h3>
          
          {commitments.length === 0 ? (
            <div className="text-center py-8">
              <Clock className="h-12 w-12 mx-auto text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                No hay compromisos
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Esta semana no tiene compromisos planificados.
              </p>
              {hasPermission('lps.manage') && (
                <div className="mt-6">
                  <button
                    onClick={() => setShowNewCommitment(true)}
                    className="btn btn-primary btn-md"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Crear Primer Compromiso
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {commitments.map((commitment) => (
                <CommitmentCard
                  key={commitment._id}
                  commitment={commitment}
                  onUpdate={refetch}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LPS