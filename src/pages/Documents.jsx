import React, { useState } from 'react'
import { useQuery } from 'react-query'
import { Plus, Search, Filter, Upload, FileText, Image, File } from 'lucide-react'
import { uploadsAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'
import FileUpload from '../components/FileUpload'
import DocumentCard from '../components/DocumentCard'

const Documents = () => {
  const { hasPermission } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [showUpload, setShowUpload] = useState(false)

  // Fetch documents
  const { data: documentsData, isLoading, error, refetch } = useQuery(
    ['documents', { search: searchTerm, type: typeFilter }],
    () => uploadsAPI.getFiles({
      search: searchTerm,
      type: typeFilter !== 'all' ? typeFilter : undefined,
      limit: 50
    }),
    {
      keepPreviousData: true
    }
  )

  const documents = documentsData?.data?.data || []
  const total = documentsData?.data?.total || 0

  const handleUploadSuccess = () => {
    setShowUpload(false)
    refetch()
  }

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
        <p className="text-red-600">Error al cargar los documentos</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Documentos
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {total} documento{total !== 1 ? 's' : ''} encontrado{total !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          {hasPermission('uploads.create') && (
            <button
              onClick={() => setShowUpload(true)}
              className="btn btn-primary btn-md"
            >
              <Upload className="h-4 w-4 mr-2" />
              Subir Documento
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
                placeholder="Buscar documentos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>

          {/* Type Filter */}
          <div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="input"
            >
              <option value="all">Todos los tipos</option>
              <option value="image">Imágenes</option>
              <option value="document">Documentos</option>
              <option value="pdf">PDF</option>
              <option value="excel">Excel</option>
              <option value="word">Word</option>
            </select>
          </div>

          {/* Sort */}
          <div>
            <select className="input">
              <option value="newest">Más recientes</option>
              <option value="oldest">Más antiguos</option>
              <option value="name">Nombre A-Z</option>
              <option value="size">Tamaño</option>
            </select>
          </div>
        </div>
      </div>

      {/* Documents Grid */}
      {documents.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto h-12 w-12 text-gray-400">
            <FileText className="h-12 w-12" />
          </div>
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            No hay documentos
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm || typeFilter !== 'all'
              ? 'No se encontraron documentos con los filtros aplicados.'
              : 'Comienza subiendo tu primer documento.'
            }
          </p>
          {hasPermission('uploads.create') && (
            <div className="mt-6">
              <button
                onClick={() => setShowUpload(true)}
                className="btn btn-primary btn-md"
              >
                <Upload className="h-4 w-4 mr-2" />
                Subir Documento
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {documents.map((document) => (
            <DocumentCard key={document._id} document={document} />
          ))}
        </div>
      )}

      {/* Upload Modal */}
      {showUpload && (
        <FileUpload
          onClose={() => setShowUpload(false)}
          onSuccess={handleUploadSuccess}
        />
      )}
    </div>
  )
}

export default Documents