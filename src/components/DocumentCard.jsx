import React from 'react'
import { FileText, Image, Download, Eye, Trash2, MoreVertical } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

const DocumentCard = ({ document }) => {
  const getFileIcon = (mimeType) => {
    if (mimeType.startsWith('image/')) {
      return <Image className="h-8 w-8 text-blue-500" />
    }
    return <FileText className="h-8 w-8 text-gray-500" />
  }

  const getFileType = (mimeType) => {
    if (mimeType.startsWith('image/')) return 'Imagen'
    if (mimeType.includes('pdf')) return 'PDF'
    if (mimeType.includes('word')) return 'Word'
    if (mimeType.includes('excel')) return 'Excel'
    if (mimeType.includes('text')) return 'Texto'
    return 'Documento'
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const handleDownload = () => {
    // Implement download functionality
    console.log('Downloading file:', document._id)
  }

  const handleView = () => {
    // Implement view functionality
    console.log('Viewing file:', document._id)
  }

  const handleDelete = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este archivo?')) {
      // Implement delete functionality
      console.log('Deleting file:', document._id)
    }
  }

  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="card-content">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            {getFileIcon(document.mimeType)}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-gray-900 truncate">
                {document.filename}
              </h3>
              <p className="text-xs text-gray-500">
                {getFileType(document.mimeType)} • {formatFileSize(document.size)}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Subido el {format(new Date(document.uploadedAt), 'dd/MM/yyyy HH:mm', { locale: es })}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <button
              onClick={handleView}
              className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded"
              title="Ver"
            >
              <Eye className="h-4 w-4" />
            </button>
            <button
              onClick={handleDownload}
              className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded"
              title="Descargar"
            >
              <Download className="h-4 w-4" />
            </button>
            <button className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">
              <MoreVertical className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* File Info */}
        <div className="mt-3 space-y-2">
          {document.description && (
            <p className="text-xs text-gray-600 line-clamp-2">
              {document.description}
            </p>
          )}

          {document.tags && document.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {document.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {document.uploadedBy && (
            <div className="text-xs text-gray-500">
              Subido por: {document.uploadedBy.name}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-4 flex space-x-2">
          <button
            onClick={handleView}
            className="btn btn-outline btn-sm flex-1"
          >
            <Eye className="h-4 w-4 mr-2" />
            Ver
          </button>
          <button
            onClick={handleDownload}
            className="btn btn-outline btn-sm flex-1"
          >
            <Download className="h-4 w-4 mr-2" />
            Descargar
          </button>
        </div>
      </div>
    </div>
  )
}

export default DocumentCard