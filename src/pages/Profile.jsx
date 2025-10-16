import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { User, Mail, Shield, Save, Camera } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { authAPI } from '../services/api'
import toast from 'react-hot-toast'

const Profile = () => {
  const { user, updateUser } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      position: user?.position || '',
    }
  })

  const onSubmit = async (data) => {
    setIsLoading(true)
    try {
      const response = await authAPI.updateProfile(data)
      updateUser(response.data)
      setIsEditing(false)
      toast.success('Perfil actualizado correctamente')
    } catch (error) {
      toast.error('Error al actualizar el perfil')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    reset()
    setIsEditing(false)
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

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Mi Perfil
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Gestiona tu información personal y configuración
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="btn btn-outline btn-md"
            >
              Editar Perfil
            </button>
          ) : (
            <div className="flex space-x-2">
              <button
                onClick={handleCancel}
                className="btn btn-outline btn-md"
              >
                Cancelar
              </button>
              <button
                onClick={handleSubmit(onSubmit)}
                disabled={isLoading}
                className="btn btn-primary btn-md"
              >
                {isLoading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Guardar
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Profile Picture and Basic Info */}
        <div className="lg:col-span-1">
          <div className="card">
            <div className="card-content">
              <div className="text-center">
                <div className="mx-auto h-24 w-24 bg-primary-100 rounded-full flex items-center justify-center">
                  <User className="h-12 w-12 text-primary-600" />
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">
                  {user?.name}
                </h3>
                <p className="text-sm text-gray-500">
                  {getRoleText(user?.role)}
                </p>
                <p className="text-sm text-gray-500">
                  {user?.email}
                </p>
                {isEditing && (
                  <button className="mt-4 btn btn-outline btn-sm">
                    <Camera className="h-4 w-4 mr-2" />
                    Cambiar Foto
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Profile Form */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-medium text-gray-900">
                Información Personal
              </h3>
            </div>
            <div className="card-content">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Nombre completo
                    </label>
                    <input
                      {...register('name', { required: 'El nombre es obligatorio' })}
                      type="text"
                      disabled={!isEditing}
                      className={`mt-1 input ${!isEditing ? 'bg-gray-50' : ''}`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Correo electrónico
                    </label>
                    <input
                      {...register('email', {
                        required: 'El correo es obligatorio',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Correo inválido'
                        }
                      })}
                      type="email"
                      disabled={!isEditing}
                      className={`mt-1 input ${!isEditing ? 'bg-gray-50' : ''}`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Teléfono
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      disabled={!isEditing}
                      className={`mt-1 input ${!isEditing ? 'bg-gray-50' : ''}`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Cargo
                    </label>
                    <input
                      {...register('position')}
                      type="text"
                      disabled={!isEditing}
                      className={`mt-1 input ${!isEditing ? 'bg-gray-50' : ''}`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Rol
                  </label>
                  <div className="mt-1 flex items-center">
                    <Shield className="h-5 w-5 text-gray-400 mr-2" />
                    <span className="text-sm text-gray-900">
                      {getRoleText(user?.role)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    El rol no se puede cambiar desde aquí
                  </p>
                </div>
              </form>
            </div>
          </div>

          {/* Security Settings */}
          <div className="card mt-6">
            <div className="card-header">
              <h3 className="text-lg font-medium text-gray-900">
                Seguridad
              </h3>
            </div>
            <div className="card-content">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">
                      Cambiar contraseña
                    </h4>
                    <p className="text-sm text-gray-500">
                      Actualiza tu contraseña para mantener tu cuenta segura
                    </p>
                  </div>
                  <button className="btn btn-outline btn-sm">
                    Cambiar
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">
                      Autenticación de dos factores
                    </h4>
                    <p className="text-sm text-gray-500">
                      Añade una capa extra de seguridad a tu cuenta
                    </p>
                  </div>
                  <button className="btn btn-outline btn-sm">
                    Configurar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile