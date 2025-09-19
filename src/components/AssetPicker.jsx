import React, { useState } from 'react'
import { Search, Filter, Download, Plus } from 'lucide-react'

const AssetPicker = ({ onAssetSelect }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState('grid')

  // Mock data for media library
  const categories = [
    { id: 'all', name: 'All Assets' },
    { id: 'video', name: 'Videos' },
    { id: 'image', name: 'Images' },
    { id: 'audio', name: 'Audio' },
    { id: 'template', name: 'Templates' }
  ]

  const mockAssets = [
    {
      id: 1,
      name: 'Corporate Background',
      type: 'video',
      category: 'business',
      tags: ['corporate', 'office', 'professional'],
      thumbnail: '/api/placeholder/300/200',
      duration: '0:15',
      premium: false
    },
    {
      id: 2,
      name: 'Modern Workspace',
      type: 'image',
      category: 'business',
      tags: ['workspace', 'modern', 'clean'],
      thumbnail: '/api/placeholder/300/200',
      premium: true
    },
    {
      id: 3,
      name: 'Upbeat Background Music',
      type: 'audio',
      category: 'music',
      tags: ['upbeat', 'energetic', 'background'],
      duration: '2:30',
      premium: false
    },
    {
      id: 4,
      name: 'Tech Presentation Template',
      type: 'template',
      category: 'templates',
      tags: ['tech', 'presentation', 'modern'],
      thumbnail: '/api/placeholder/300/200',
      premium: true
    },
    {
      id: 5,
      name: 'Nature Landscape',
      type: 'video',
      category: 'nature',
      tags: ['nature', 'landscape', 'peaceful'],
      thumbnail: '/api/placeholder/300/200',
      duration: '0:30',
      premium: false
    },
    {
      id: 6,
      name: 'Abstract Shapes',
      type: 'image',
      category: 'abstract',
      tags: ['abstract', 'geometric', 'colorful'],
      thumbnail: '/api/placeholder/300/200',
      premium: false
    }
  ]

  const filteredAssets = mockAssets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         asset.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || asset.type === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleAssetSelect = (asset) => {
    onAssetSelect({
      ...asset,
      url: asset.thumbnail // In real app, this would be the actual file URL
    })
  }

  return (
    <div className="card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <h3 className="text-lg font-semibold mb-4 sm:mb-0">Media Library</h3>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search assets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <button className="p-2 text-gray-500 hover:text-gray-600 rounded-md hover:bg-gray-100">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`
              px-4 py-2 text-sm font-medium rounded-lg transition-colors
              ${selectedCategory === category.id
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }
            `}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Assets Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAssets.map((asset) => (
          <div key={asset.id} className="group relative border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              <div className="w-full h-40 bg-gray-200 flex items-center justify-center">
                {asset.type === 'audio' ? (
                  <div className="text-center">
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-white font-bold">♪</span>
                    </div>
                    <p className="text-sm font-medium">{asset.name}</p>
                  </div>
                ) : (
                  <div className="w-full h-full bg-gray-300 flex items-center justify-center text-gray-500">
                    {asset.type === 'video' ? 'Video' : 
                     asset.type === 'image' ? 'Image' : 'Template'}
                  </div>
                )}
              </div>
              
              {asset.premium && (
                <div className="absolute top-2 right-2">
                  <span className="bg-accent text-white text-xs px-2 py-1 rounded-full font-medium">
                    PRO
                  </span>
                </div>
              )}
              
              {asset.duration && (
                <div className="absolute bottom-2 right-2">
                  <span className="bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                    {asset.duration}
                  </span>
                </div>
              )}

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                <button
                  onClick={() => handleAssetSelect(asset)}
                  className="bg-primary text-white p-2 rounded-full hover:bg-opacity-90"
                >
                  <Plus size={20} />
                </button>
                <button className="bg-white text-gray-700 p-2 rounded-full hover:bg-gray-100">
                  <Download size={20} />
                </button>
              </div>
            </div>
            
            <div className="p-3">
              <h4 className="font-medium text-text truncate">{asset.name}</h4>
              <div className="flex flex-wrap gap-1 mt-2">
                {asset.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredAssets.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search size={48} className="mx-auto" />
          </div>
          <h4 className="text-lg font-medium text-text mb-2">No assets found</h4>
          <p className="text-muted">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  )
}

export default AssetPicker