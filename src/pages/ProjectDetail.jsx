import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from 'react-query'
import { 
  ArrowLeft, 
  Edit, 
  MoreVertical, 
  Calendar, 
  Users, 
  DollarSign, 
  MapPin,
  FileText,
  CheckSquare,
  BarChart3
} from 'lucide-react'
import { projectsAPI, tasksAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { useSocket } from '../context/SocketContext'
import LoadingSpinner from '../components/LoadingSpinner'
import ProjectHeader from '../components/ProjectHeader'
import ProjectTabs from '../components/ProjectTabs'
import ProjectOverview from '../components/ProjectOverview'
import ProjectTasks from '../components/ProjectTasks'
import ProjectTeam from '../components/ProjectTeam'
import ProjectDocuments from '../components/ProjectDocuments'
import ProjectReports from '../components/ProjectReports'

const ProjectDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { hasPermission } = useAuth()
  const { joinProject, leaveProject } = useSocket()
  const [activeTab, setActiveTab] = useState('overview')

  // Fetch project details
  const { data: projectData, isLoading, error } = useQuery(
    ['project', id],
    () => projectsAPI.getProject(id),
    {
      enabled: !!id
    }
  )

  // Fetch project tasks
  const { data: tasksData } = useQuery(
    ['project-tasks', id],
    () => tasksAPI.getTasks(id),
    {
      enabled: !!id
    }
  )

  // Join project room for real-time updates
  React.useEffect(() => {
    if (id) {
      joinProject(id)
      return () => leaveProject(id)
    }
  }, [id, joinProject, leaveProject])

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
        <p className="text-red-600">Error al cargar el proyecto</p>
        <button
          onClick={() => navigate('/projects')}
          className="mt-4 btn btn-outline"
        >
          Volver a proyectos
        </button>
      </div>
    )
  }

  const project = projectData?.data
  const tasks = tasksData?.data?.data || []

  if (!project) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Proyecto no encontrado</p>
        <button
          onClick={() => navigate('/projects')}
          className="mt-4 btn btn-outline"
        >
          Volver a proyectos
        </button>
      </div>
    )
  }

  const tabs = [
    { id: 'overview', name: 'Resumen', icon: BarChart3 },
    { id: 'tasks', name: 'Tareas', icon: CheckSquare },
    { id: 'team', name: 'Equipo', icon: Users },
    { id: 'documents', name: 'Documentos', icon: FileText },
    { id: 'reports', name: 'Reportes', icon: BarChart3 },
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <ProjectOverview project={project} tasks={tasks} />
      case 'tasks':
        return <ProjectTasks projectId={id} tasks={tasks} />
      case 'team':
        return <ProjectTeam project={project} />
      case 'documents':
        return <ProjectDocuments projectId={id} />
      case 'reports':
        return <ProjectReports project={project} />
      default:
        return <ProjectOverview project={project} tasks={tasks} />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/projects')}
            className="text-gray-400 hover:text-gray-600"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
            <p className="text-sm text-gray-500">{project.description}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {hasPermission('projects.edit') && (
            <button className="btn btn-outline btn-md">
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </button>
          )}
          <button className="text-gray-400 hover:text-gray-600">
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Project Header Info */}
      <ProjectHeader project={project} />

      {/* Tabs */}
      <ProjectTabs 
        tabs={tabs} 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />

      {/* Tab Content */}
      <div className="mt-6">
        {renderTabContent()}
      </div>
    </div>
  )
}

export default ProjectDetail