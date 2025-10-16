import React, { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { X, Upload, File, Image, AlertCircle } from 'lucide-react'
import { uploadsAPI } from '../services/api'
import toast from 'react-hot-toast'

const FileUpload = ({ onClose, onSuccess, projectId, taskId }) => {
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [files, setFiles] = useState([])

  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      progress: 0,
      status: 'pending'
    }))
    setFiles(prev => [...prev, ...newFiles])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'],
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'text/plain': ['.txt']
    },
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: true
  })

  const removeFile = (fileId) => {
    setFiles(prev => prev.filter(f => f.id !== fileId))
  }

  const uploadFile = async (fileData) => {
    const formData = new FormData()
    formData.append('file', fileData.file)
    formData.append('metadata', JSON.stringify({
      projectId,
      taskId,
      uploadedBy: 'current-user-id' // This should come from auth context
    }))

    try {
      const response = await uploadsAPI.uploadFile(formData, (progressEvent) => {
        const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total)
        setUploadProgress(progress)
      })

      return response.data
    } catch (error) {
      throw error
    }
  }

  const handleUpload = async () => {
    if (files.length === 0) return

    setUploading(true)
    const uploadPromises = files.map(async (fileData) => {
      try {
        const result = await uploadFile(fileData)
        return { ...fileData, status: 'success', result }
      } catch (error) {
        return { ...fileData, status: 'error', error: error.message }
      }
    })

    try {
      const results = await Promise.all(uploadPromises)
      const successCount = results.filter(r => r.status === 'success').length
      const errorCount = results.filter(r => r.status === 'error').length

      if (successCount > 0) {
        toast.success(`${successCount} archivo${successCount !== 1 ? 's' : ''} subido${successCount !== 1 ? 's' : ''} correctamente`)
        onSuccess?.()
      }

      if (errorCount > 0) {
        toast.error(`${errorCount} archivo${errorCount !== 1 ? 's' : ''} falló${errorCount !== 1 ? 'ron' : ''} al subir`)
      }

      if (successCount > 0) {
        onClose()
      }
    } catch (error) {
      toast.error('Error al subir los archivos')
    } finally {
      setUploading(false)
    }
  }

  const getFileIcon = (file) => {
    if (file.type.startsWith('image/')) {
      return <Image className="h-5 w-5 text-blue-500" />
    }
    return <File className="h-5 w-5 text-gray-500" />
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div className="mt-3">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              Subir Archivos
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Dropzone */}
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
              isDragActive
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <p className="text-sm text-gray-600">
              {isDragActive
                ? 'Suelta los archivos aquí...'
                : 'Arrastra archivos aquí o haz clic para seleccionar'
              }
            </p>
            <p className="text-xs text-gray-500 mt-2">
              PNG, JPG, PDF, DOC, XLS hasta 10MB
            </p>
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div className="mt-4 space-y-2">
              <h4 className="text-sm font-medium text-gray-900">
                Archivos seleccionados ({files.length})
              </h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {files.map((fileData) => (
                  <div
                    key={fileData.id}
                    className="flex items-center justify-between p-2 bg-gray-50 rounded"
                  >
                    <div className="flex items-center space-x-2">
                      {getFileIcon(fileData.file)}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {fileData.file.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatFileSize(fileData.file.size)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {fileData.status === 'success' && (
                        <span className="text-green-600 text-xs">✓</span>
                      )}
                      {fileData.status === 'error' && (
                        <AlertCircle className="h-4 w-4 text-red-500" />
                      )}
                      <button
                        onClick={() => removeFile(fileData.id)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="mt-6 flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="btn btn-outline btn-md"
              disabled={uploading}
            >
              Cancelar
            </button>
            <button
              onClick={handleUpload}
              disabled={files.length === 0 || uploading}
              className="btn btn-primary btn-md"
            >
              {uploading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                  Subiendo...
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4 mr-2" />
                  Subir Archivos
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FileUpload