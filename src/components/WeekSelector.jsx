import React from 'react'
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react'
import { format, addWeeks, subWeeks } from 'date-fns'
import { es } from 'date-fns/locale'

const WeekSelector = ({ selectedWeek, onWeekChange }) => {
  const goToPreviousWeek = () => {
    onWeekChange(subWeeks(selectedWeek, 1))
  }

  const goToNextWeek = () => {
    onWeekChange(addWeeks(selectedWeek, 1))
  }

  const goToCurrentWeek = () => {
    onWeekChange(new Date())
  }

  const getWeekRange = (date) => {
    const startOfWeek = new Date(date)
    startOfWeek.setDate(date.getDate() - date.getDay())
    const endOfWeek = new Date(startOfWeek)
    endOfWeek.setDate(startOfWeek.getDate() + 6)
    
    return {
      start: startOfWeek,
      end: endOfWeek
    }
  }

  const weekRange = getWeekRange(selectedWeek)
  const isCurrentWeek = format(selectedWeek, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')

  return (
    <div className="flex items-center space-x-4">
      <button
        onClick={goToPreviousWeek}
        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <div className="flex items-center space-x-2">
        <Calendar className="h-5 w-5 text-gray-400" />
        <div className="text-center">
          <p className="text-sm font-medium text-gray-900">
            {format(weekRange.start, 'dd MMM', { locale: es })} - {format(weekRange.end, 'dd MMM yyyy', { locale: es })}
          </p>
          <p className="text-xs text-gray-500">
            Semana {format(weekRange.start, 'w', { locale: es })} de {format(weekRange.start, 'yyyy', { locale: es })}
          </p>
        </div>
      </div>

      <button
        onClick={goToNextWeek}
        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {!isCurrentWeek && (
        <button
          onClick={goToCurrentWeek}
          className="px-3 py-1 text-xs font-medium text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-md"
        >
          Esta Semana
        </button>
      )}
    </div>
  )
}

export default WeekSelector