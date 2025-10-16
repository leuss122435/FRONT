import React from 'react'
import { User, Mail, Phone, Shield, MoreVertical, Edit, Trash2 } from 'lucide-react'

const UserCard = ({ user }) => {
  const getRoleColor = (role) => {
    switch (role) {
      case 'admin':
        return 'bg-red-100 text-red-800'
      case 'gerente':
        return 'bg-blue-100 text-blue-800'
      case 'ingeniero':
        return 'bg-green-100 text-green-800'
      case 'operario':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getRoleText = (role) => {
    switch (role) {
      case 'admin':
        return 'Administrador'
      case 'gerente':
        return 'Gerente'
      case 'ingeniero':
        return 'Ingeniero'
      case 'operario':
        return 'Operario'
      default:
        return role
    }
  }

  const getStatusColor = (isActive) => {
    return isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
  }

  const getStatusText = (isActive) => {
    return isActive ? 'Activo' : 'Inactivo'
  }

  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="card-content">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <div className="h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-primary-600" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-medium text-gray-900 truncate">
                {user.name}
              </h3>
              <p className="text-sm text-gray-500 truncate">
                {user.email}
              </p>
              <div className="mt-2 flex items-center space-x-2">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                  <Shield className="h-3 w-3 mr-1" />
                  {getRoleText(user.role)}
                </span>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(user.isActive)}`}>
                  {getStatusText(user.isActive)}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <button className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">
              <Edit className="h-4 w-4" />
            </button>
            <button className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">
              <MoreVertical className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-4 space-y-2">
          {user.phone && (
            <div className="flex items-center text-sm text-gray-600">
              <Phone className="h-4 w-4 mr-2 text-gray-400" />
              <span>{user.phone}</span>
            </div>
          )}
          
          <div className="flex items-center text-sm text-gray-600">
            <Mail className="h-4 w-4 mr-2 text-gray-400" />
            <span className="truncate">{user.email}</span>
          </div>

          {user.position && (
            <div className="text-sm text-gray-600">
              <span className="font-medium">Cargo:</span> {user.position}
            </div>
          )}

          {user.department && (
            <div className="text-sm text-gray-600">
              <span className="font-medium">Departamento:</span> {user.department}
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-lg font-semibold text-gray-900">
                {user.projectsCount || 0}
              </p>
              <p className="text-xs text-gray-500">Proyectos</p>
            </div>
            <div>
              <p className="text-lg font-semibold text-gray-900">
                {user.tasksCount || 0}
              </p>
              <p className="text-xs text-gray-500">Tareas</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 flex space-x-2">
          <button className="btn btn-outline btn-sm flex-1">
            <Mail className="h-4 w-4 mr-2" />
            Contactar
          </button>
          <button className="btn btn-outline btn-sm flex-1">
            Ver Perfil
          </button>
        </div>
      </div>
    </div>
  )
}

export default UserCard