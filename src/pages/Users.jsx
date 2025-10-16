import React, { useState } from 'react'
import { useQuery } from 'react-query'
import { Plus, Search, User, Mail, Shield, MoreVertical } from 'lucide-react'
import { usersAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'
import UserCard from '../components/UserCard'

const Users = () => {
  const { hasPermission } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [showNewUser, setShowNewUser] = useState(false)

  // Fetch users
  const { data: usersData, isLoading, error } = useQuery(
    ['users', { search: searchTerm, role: roleFilter }],
    () => usersAPI.getUsers({
      search: searchTerm,
      role: roleFilter !== 'all' ? roleFilter : undefined,
      limit: 50
    }),
    {
      keepPreviousData: true
    }
  )

  const users = usersData?.data?.data || []
  const total = usersData?.data?.total || 0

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
        <p className="text-red-600">Error al cargar los usuarios</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Usuarios
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {total} usuario{total !== 1 ? 's' : ''} encontrado{total !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          {hasPermission('users.create') && (
            <button
              onClick={() => setShowNewUser(true)}
              className="btn btn-primary btn-md"
            >
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Usuario
            </button>
          )}
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Search */}
          <div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Buscar usuarios..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>

          {/* Role Filter */}
          <div>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="input"
            >
              <option value="all">Todos los roles</option>
              <option value="admin">Administrador</option>
              <option value="gerente">Gerente</option>
              <option value="ingeniero">Ingeniero</option>
              <option value="operario">Operario</option>
            </select>
          </div>

          {/* Sort */}
          <div>
            <select className="input">
              <option value="name">Nombre A-Z</option>
              <option value="created">Más recientes</option>
              <option value="role">Por rol</option>
            </select>
          </div>
        </div>
      </div>

      {/* Users Grid */}
      {users.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto h-12 w-12 text-gray-400">
            <User className="h-12 w-12" />
          </div>
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            No hay usuarios
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm || roleFilter !== 'all'
              ? 'No se encontraron usuarios con los filtros aplicados.'
              : 'Comienza agregando el primer usuario.'
            }
          </p>
          {hasPermission('users.create') && (
            <div className="mt-6">
              <button
                onClick={() => setShowNewUser(true)}
                className="btn btn-primary btn-md"
              >
                <Plus className="h-4 w-4 mr-2" />
                Agregar Usuario
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((user) => (
            <UserCard key={user._id} user={user} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Users