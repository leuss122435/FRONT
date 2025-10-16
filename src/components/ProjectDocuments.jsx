import React, { useState } from 'react'
import { useQuery } from 'react-query'
import { 
  Upload, 
  FileText, 
  Image, 
  Download, 
  Trash2, 
  Eye,
  Search,
  Filter
} from 'lucide-react'
import { uploadsAPI } from '../services/api'
import FileUpload from './FileUpload'

const ProjectDocuments = ({ projectId }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [showUpload, setShowUpload] = useState(false)

  // Fetch project documents
  const { data: documentsData, isLoading, refetch } = useQuery(
    ['project-documents', projectId],
    () => uploadsAPI.getFiles({ projectId }),
    {
      enabled: !!projectId
    }
  )

  const documents = documentsData?.data?.data || []

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.filename.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === 'all' || doc.mimeType.startsWith(typeFilter)
    return matchesSearch && matchesType
  })

  const getFileIcon = (mimeType) => {
    if (mimeType.startsWith('image/')) {
      return <Image className="h-5 w-5 text-blue-500" />
    }
    return <FileText className="h-5 w-5 text-gray-500" />
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const handleDownload = async (fileId) => {
    try {
      const response = await uploadsAPI.getFile(fileId)
      // Handle file download
      console.log('Downloading file:', fileId)
    } catch (error) {
      console.error('Error downloading file:', error)
    }
  }

  const handleDelete = async (fileId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este archivo?')) {
      try {
        await uploadsAPI.deleteFile(fileId)
        refetch()
      } catch (error) {
        console.error('Error deleting file:', error)
      }
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary-600 border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-medium text-gray-900">
            Documentos del Proyecto
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            {documents.length} documento{documents.length !== 1 ? 's' : ''} en total
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          <button
            onClick={() => setShowUpload(true)}
            className="btn btn-primary btn-md"
          >
            <Upload className="h-4 w-4 mr-2" />
            Subir Documento
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
          <div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="input"
            >
              <option value="all">Todos los tipos</option>
              <option value="image">Imágenes</option>
              <option value="application">Documentos</option>
              <option value="text">Texto</option>
            </select>
          </div>
        </div>
      </div>

      {/* Documents Grid */}
      {filteredDocuments.length === 0 ? (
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
              : 'Este proyecto no tiene documentos aún.'
            }
          </p>
          <div className="mt-6">
            <button
              onClick={() => setShowUpload(true)}
              className="btn btn-primary btn-md"
            >
              <Upload className="h-4 w-4 mr-2" />
              Subir Primer Documento
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDocuments.map((document) => (
            <div key={document._id} className="card">
              <div className="card-content">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    {getFileIcon(document.mimeType)}
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-medium text-gray-900 truncate">
                        {document.filename}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {formatFileSize(document.size)}
                      </p>
                      <p className="text-xs text-gray-400">
                        {new Date(document.uploadedAt).toLocaleDateString('es-ES')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => handleDownload(document._id)}
                      className="text-gray-400 hover:text-gray-600"
                      title="Descargar"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                    <button
                      className="text-gray-400 hover:text-gray-600"
                      title="Ver"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(document._id)}
                      className="text-gray-400 hover:text-red-600"
                      title="Eliminar"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      {showUpload && (
        <FileUpload
          onClose={() => setShowUpload(false)}
          onSuccess={() => {
            setShowUpload(false)
            refetch()
          }}
          projectId={projectId}
        />
      )}
    </div>
  )
}

export default ProjectDocuments