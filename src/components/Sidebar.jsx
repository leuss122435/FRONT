import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { 
  Home, 
  FolderOpen, 
  CheckSquare, 
  FileText, 
  Calendar, 
  BarChart3, 
  Users, 
  Settings,
  X
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import clsx from 'clsx'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: Home, permission: 'dashboard.view' },
  { name: 'Proyectos', href: '/projects', icon: FolderOpen, permission: 'projects.view' },
  { name: 'Tareas', href: '/tasks', icon: CheckSquare, permission: 'tasks.view' },
  { name: 'Documentos', href: '/documents', icon: FileText, permission: 'uploads.view' },
  { name: 'LPS', href: '/lps', icon: Calendar, permission: 'lps.view' },
  { name: 'Reportes', href: '/reports', icon: BarChart3, permission: 'reports.view' },
  { name: 'Usuarios', href: '/users', icon: Users, permission: 'users.view', roles: ['admin', 'gerente'] },
]

const Sidebar = ({ isOpen, onClose }) => {
  const { hasPermission, hasAnyRole } = useAuth()
  const location = useLocation()

  const filteredNavigation = navigation.filter(item => {
    // Check permission
    if (item.permission && !hasPermission(item.permission)) {
      return false
    }
    
    // Check roles
    if (item.roles && !hasAnyRole(item.roles)) {
      return false
    }
    
    return true
  })

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden md:flex md:flex-shrink-0">
        <div className="flex flex-col w-64">
          <div className="flex flex-col h-0 flex-1 bg-white border-r border-gray-200">
            <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
              <div className="flex items-center flex-shrink-0 px-4">
                <h1 className="text-xl font-bold text-gray-900">
                  Gestor de Proyectos
                </h1>
              </div>
              <nav className="mt-5 flex-1 px-2 space-y-1">
                {filteredNavigation.map((item) => {
                  const isActive = location.pathname === item.href
                  return (
                    <NavLink
                      key={item.name}
                      to={item.href}
                      className={clsx(
                        'group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors',
                        isActive
                          ? 'bg-primary-100 text-primary-900'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      )}
                    >
                      <item.icon
                        className={clsx(
                          'mr-3 flex-shrink-0 h-6 w-6',
                          isActive ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-500'
                        )}
                      />
                      {item.name}
                    </NavLink>
                  )
                })}
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sidebar */}
      <div className={clsx(
        'fixed inset-y-0 left-0 z-50 w-64 bg-white transform transition-transform duration-300 ease-in-out md:hidden',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">
            Gestor de Proyectos
          </h1>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <nav className="mt-5 px-2 space-y-1">
          {filteredNavigation.map((item) => {
            const isActive = location.pathname === item.href
            return (
              <NavLink
                key={item.name}
                to={item.href}
                onClick={onClose}
                className={clsx(
                  'group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors',
                  isActive
                    ? 'bg-primary-100 text-primary-900'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                )}
              >
                <item.icon
                  className={clsx(
                    'mr-3 flex-shrink-0 h-6 w-6',
                    isActive ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-500'
                  )}
                />
                {item.name}
              </NavLink>
            )
          })}
        </nav>
      </div>
    </>
  )
}

export default Sidebar