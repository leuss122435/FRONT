import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Plus, 
  FolderOpen, 
  CheckSquare, 
  FileText, 
  Calendar,
  Upload
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const QuickActions = () => {
  const { hasPermission } = useAuth()

  const actions = [
    {
      name: 'Nuevo Proyecto',
      href: '/projects/new',
      icon: Plus,
      description: 'Crear un nuevo proyecto',
      permission: 'projects.create',
      color: 'blue'
    },
    {
      name: 'Nueva Tarea',
      href: '/tasks/new',
      icon: CheckSquare,
      description: 'Crear una nueva tarea',
      permission: 'tasks.create',
      color: 'green'
    },
    {
      name: 'Subir Documento',
      href: '/documents/upload',
      icon: Upload,
      description: 'Subir evidencia o documento',
      permission: 'uploads.create',
      color: 'purple'
    },
    {
      name: 'Planificación LPS',
      href: '/lps',
      icon: Calendar,
      description: 'Gestionar planificación semanal',
      permission: 'lps.manage',
      color: 'orange'
    },
    {
      name: 'Ver Proyectos',
      href: '/projects',
      icon: FolderOpen,
      description: 'Explorar todos los proyectos',
      permission: 'projects.view',
      color: 'gray'
    },
    {
      name: 'Ver Reportes',
      href: '/reports',
      icon: FileText,
      description: 'Ver análisis y reportes',
      permission: 'reports.view',
      color: 'indigo'
    }
  ]

  const filteredActions = actions.filter(action => 
    hasPermission(action.permission)
  )

  const colorClasses = {
    blue: 'bg-blue-50 text-blue-700 hover:bg-blue-100',
    green: 'bg-green-50 text-green-700 hover:bg-green-100',
    purple: 'bg-purple-50 text-purple-700 hover:bg-purple-100',
    orange: 'bg-orange-50 text-orange-700 hover:bg-orange-100',
    gray: 'bg-gray-50 text-gray-700 hover:bg-gray-100',
    indigo: 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {filteredActions.map((action) => {
        const Icon = action.icon
        return (
          <Link
            key={action.name}
            to={action.href}
            className={`relative rounded-lg border border-gray-300 px-6 py-5 shadow-sm flex items-center space-x-3 hover:shadow-md transition-shadow ${colorClasses[action.color]}`}
          >
            <div className="flex-shrink-0">
              <Icon className="h-6 w-6" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="absolute inset-0" aria-hidden="true" />
              <p className="text-sm font-medium">{action.name}</p>
              <p className="text-sm opacity-75">{action.description}</p>
            </div>
          </Link>
        )
      })}
    </div>
  )
}

export default QuickActions