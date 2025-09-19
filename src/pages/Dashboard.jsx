import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Video, 
  TrendingUp, 
  Clock, 
  Play,
  MoreHorizontal,
  Download,
  Share2
} from 'lucide-react'

const Dashboard = () => {
  const [projects] = useState([
    {
      id: 1,
      name: 'Product Demo Video',
      status: 'completed',
      thumbnail: '/api/placeholder/300/200',
      createdAt: '2024-01-15',
      optimizationScore: 85
    },
    {
      id: 2,
      name: 'Social Media Promo',
      status: 'processing',
      thumbnail: '/api/placeholder/300/200',
      createdAt: '2024-01-14',
      optimizationScore: null
    },
    {
      id: 3,
      name: 'Tutorial Series Intro',
      status: 'draft',
      thumbnail: '/api/placeholder/300/200',
      createdAt: '2024-01-13',
      optimizationScore: 72
    }
  ])

  const stats = [
    { name: 'Total Videos', value: '24', icon: Video, change: '+12%' },
    { name: 'Avg. Engagement', value: '8.2%', icon: TrendingUp, change: '+2.4%' },
    { name: 'Processing Time', value: '3.2m', icon: Clock, change: '-15%' },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'processing': return 'bg-blue-100 text-blue-800'
      case 'draft': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome back!</h1>
        <p className="text-lg opacity-90 mb-6">
          Ready to create amazing videos? Let's turn your ideas into engaging content.
        </p>
        <Link to="/editor" className="inline-flex items-center bg-white text-primary px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
          <Video size={20} className="mr-2" />
          Start Creating
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted">{stat.name}</p>
                  <p className="text-2xl font-bold text-text mt-2">{stat.value}</p>
                </div>
                <div className="p-3 bg-primary bg-opacity-10 rounded-lg">
                  <Icon size={24} className="text-primary" />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-sm text-green-600 font-medium">{stat.change}</span>
                <span className="text-sm text-muted ml-2">vs last month</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Projects */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-text">Recent Projects</h3>
          <Link to="/editor" className="text-primary hover:text-opacity-80 font-medium">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <div className="w-full h-40 bg-gray-200 flex items-center justify-center">
                  <Video size={48} className="text-gray-400" />
                </div>
                {project.status === 'completed' && (
                  <button className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 hover:opacity-100 transition-opacity">
                    <Play size={32} className="text-white" />
                  </button>
                )}
                <div className="absolute top-3 right-3">
                  <button className="p-1 bg-white rounded-full shadow-md">
                    <MoreHorizontal size={16} className="text-gray-600" />
                  </button>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-text truncate">{project.name}</h4>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>
                
                <p className="text-sm text-muted mb-3">{project.createdAt}</p>
                
                {project.optimizationScore && (
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted">Optimization Score</span>
                      <span className="font-medium">{project.optimizationScore}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${project.optimizationScore}%` }}
                      />
                    </div>
                  </div>
                )}
                
                {project.status === 'completed' && (
                  <div className="flex items-center space-x-2">
                    <button className="flex items-center px-3 py-2 text-sm font-medium text-primary hover:bg-primary hover:bg-opacity-10 rounded-md transition-colors">
                      <Download size={16} className="mr-1" />
                      Download
                    </button>
                    <button className="flex items-center px-3 py-2 text-sm font-medium text-muted hover:bg-gray-100 rounded-md transition-colors">
                      <Share2 size={16} className="mr-1" />
                      Share
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link to="/media" className="card hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center">
            <div className="p-3 bg-accent bg-opacity-10 rounded-lg mr-4">
              <Video size={24} className="text-accent" />
            </div>
            <div>
              <h4 className="font-semibold text-text">Explore Media Library</h4>
              <p className="text-sm text-muted">Access thousands of royalty-free assets</p>
            </div>
          </div>
        </Link>

        <Link to="/promotion" className="card hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center">
            <div className="p-3 bg-primary bg-opacity-10 rounded-lg mr-4">
              <Share2 size={24} className="text-primary" />
            </div>
            <div>
              <h4 className="font-semibold text-text">Cross-Promotion Network</h4>
              <p className="text-sm text-muted">Connect with other creators</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default Dashboard