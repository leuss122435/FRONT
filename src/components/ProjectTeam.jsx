import React from 'react'
import { User, Mail, Phone, MapPin, Calendar } from 'lucide-react'

const ProjectTeam = ({ project }) => {
  const team = project.team || []

  const getRoleColor = (role) => {
    switch (role) {
      case 'project_manager':
        return 'bg-blue-100 text-blue-800'
      case 'engineer':
        return 'bg-green-100 text-green-800'
      case 'supervisor':
        return 'bg-yellow-100 text-yellow-800'
      case 'worker':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getRoleText = (role) => {
    switch (role) {
      case 'project_manager':
        return 'Gerente de Proyecto'
      case 'engineer':
        return 'Ingeniero'
      case 'supervisor':
        return 'Supervisor'
      case 'worker':
        return 'Operario'
      default:
        return role
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-medium text-gray-900">
            Equipo del Proyecto
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            {team.length} miembro{team.length !== 1 ? 's' : ''} del equipo
          </p>
        </div>
      </div>

      {/* Team Grid */}
      {team.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto h-12 w-12 text-gray-400">
            <User className="h-12 w-12" />
          </div>
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            No hay miembros en el equipo
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Este proyecto no tiene miembros asignados aún.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <div key={member._id} className="card">
              <div className="card-content">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-primary-600" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg font-medium text-gray-900 truncate">
                      {member.name}
                    </h4>
                    <p className="text-sm text-gray-500 truncate">
                      {member.email}
                    </p>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-2 ${getRoleColor(member.roleInProject)}`}>
                      {getRoleText(member.roleInProject)}
                    </span>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="mt-4 space-y-2">
                  {member.phone && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Phone className="h-4 w-4 mr-2 text-gray-400" />
                      <span>{member.phone}</span>
                    </div>
                  )}
                  
                  {member.location && (
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                      <span className="truncate">{member.location}</span>
                    </div>
                  )}

                  {member.joinedAt && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                      <span>
                        Se unió el {new Date(member.joinedAt).toLocaleDateString('es-ES')}
                      </span>
                    </div>
                  )}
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
          ))}
        </div>
      )}

      {/* Add Member Button */}
      <div className="text-center">
        <button className="btn btn-primary btn-md">
          <User className="h-4 w-4 mr-2" />
          Agregar Miembro
        </button>
      </div>
    </div>
  )
}

export default ProjectTeam