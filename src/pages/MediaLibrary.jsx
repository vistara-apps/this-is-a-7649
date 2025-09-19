import React, { useState } from 'react'
import AssetPicker from '../components/AssetPicker'
import { Upload, Star, Download, Grid3X3, List, Filter } from 'lucide-react'

const MediaLibrary = () => {
  const [viewMode, setViewMode] = useState('grid')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const handleAssetSelect = (asset) => {
    console.log('Asset selected:', asset)
    // In a real app, this would add to current project or favorites
  }

  const stats = [
    { name: 'Total Assets', value: '2,847', icon: Grid3X3 },
    { name: 'Favorites', value: '23', icon: Star },
    { name: 'Downloads', value: '156', icon: Download },
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text mb-2">Media Library</h1>
          <p className="text-muted">Discover and use high-quality royalty-free assets</p>
        </div>
        <button className="btn-primary flex items-center mt-4 sm:mt-0">
          <Upload size={20} className="mr-2" />
          Upload Assets
        </button>
      </div>

      {/* Stats */}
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
            </div>
          )
        })}
      </div>

      {/* Asset Picker */}
      <AssetPicker onAssetSelect={handleAssetSelect} />
    </div>
  )
}

export default MediaLibrary