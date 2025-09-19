import React, { useState } from 'react'
import UploadZone from '../components/UploadZone'
import AssetPicker from '../components/AssetPicker'
import VideoPreview from '../components/VideoPreview'
import OptimizationPanel from '../components/OptimizationPanel'
import { Play, Download, Share2, Settings, Sparkles } from 'lucide-react'

const VideoEditor = () => {
  const [currentProject, setCurrentProject] = useState({
    name: 'Untitled Project',
    assets: [],
    layout: 'default',
    optimization: {
      titleSuggestions: [],
      tags: [],
      score: 0
    }
  })
  const [activeTab, setActiveTab] = useState('upload')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleAssetUpload = (files) => {
    const newAssets = Array.from(files).map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      type: file.type.startsWith('video/') ? 'video' : 
            file.type.startsWith('image/') ? 'image' : 'other',
      file: file,
      url: URL.createObjectURL(file)
    }))
    
    setCurrentProject(prev => ({
      ...prev,
      assets: [...prev.assets, ...newAssets]
    }))
  }

  const handleLibraryAssetAdd = (asset) => {
    setCurrentProject(prev => ({
      ...prev,
      assets: [...prev.assets, { ...asset, id: Date.now() + Math.random() }]
    }))
  }

  const handleGenerateVideo = async () => {
    setIsProcessing(true)
    
    // Simulate video processing
    setTimeout(() => {
      setIsProcessing(false)
      // Mock optimization results
      setCurrentProject(prev => ({
        ...prev,
        optimization: {
          titleSuggestions: [
            "5 Amazing Tips That Will Change Your Life",
            "The Ultimate Guide to Success in 2024",
            "Watch This Before It's Too Late!"
          ],
          tags: ["trending", "viral", "educational", "lifestyle"],
          score: 78
        }
      }))
    }, 3000)
  }

  const tabs = [
    { id: 'upload', name: 'Upload Assets', icon: 'upload' },
    { id: 'library', name: 'Media Library', icon: 'library' },
    { id: 'preview', name: 'Preview', icon: 'play' },
    { id: 'optimize', name: 'Optimize', icon: 'sparkles' }
  ]

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-text mb-2">Video Editor</h1>
            <input 
              type="text"
              value={currentProject.name}
              onChange={(e) => setCurrentProject(prev => ({ ...prev, name: e.target.value }))}
              className="text-lg font-medium text-muted bg-transparent border-none outline-none focus:text-text"
              placeholder="Project name..."
            />
          </div>
          <div className="flex items-center space-x-3">
            <button className="btn-secondary">
              <Settings size={20} className="mr-2" />
              Settings
            </button>
            <button 
              onClick={handleGenerateVideo}
              disabled={currentProject.assets.length === 0 || isProcessing}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Processing...
                </>
              ) : (
                <>
                  <Sparkles size={20} className="mr-2" />
                  Generate Video
                </>
              )}
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors
                ${activeTab === tab.id 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-muted hover:text-text'
                }
              `}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2">
          {activeTab === 'upload' && (
            <div className="space-y-6">
              <UploadZone onUpload={handleAssetUpload} />
              
              {currentProject.assets.length > 0 && (
                <div className="card">
                  <h3 className="text-lg font-semibold mb-4">Uploaded Assets</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {currentProject.assets.map((asset) => (
                      <div key={asset.id} className="border border-gray-200 rounded-lg p-3">
                        <div className="w-full h-24 bg-gray-100 rounded-md mb-2 flex items-center justify-center">
                          {asset.type === 'video' ? (
                            <video src={asset.url} className="w-full h-full object-cover rounded-md" />
                          ) : asset.type === 'image' ? (
                            <img src={asset.url} alt={asset.name} className="w-full h-full object-cover rounded-md" />
                          ) : (
                            <div className="text-gray-400 text-xs">File</div>
                          )}
                        </div>
                        <p className="text-sm font-medium truncate">{asset.name}</p>
                        <p className="text-xs text-muted capitalize">{asset.type}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'library' && (
            <AssetPicker onAssetSelect={handleLibraryAssetAdd} />
          )}

          {activeTab === 'preview' && (
            <VideoPreview project={currentProject} />
          )}

          {activeTab === 'optimize' && (
            <OptimizationPanel optimization={currentProject.optimization} />
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Project Info */}
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Project Details</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-muted">Assets</label>
                <p className="text-text">{currentProject.assets.length} files</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted">Layout</label>
                <select 
                  value={currentProject.layout}
                  onChange={(e) => setCurrentProject(prev => ({ ...prev, layout: e.target.value }))}
                  className="w-full mt-1 p-2 border border-gray-200 rounded-md"
                >
                  <option value="default">Default Layout</option>
                  <option value="split">Split Screen</option>
                  <option value="overlay">Text Overlay</option>
                  <option value="slideshow">Slideshow</option>
                </select>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center justify-center py-2 px-4 text-sm font-medium text-primary bg-primary bg-opacity-10 rounded-md hover:bg-opacity-20 transition-colors">
                <Play size={16} className="mr-2" />
                Preview Video
              </button>
              <button className="w-full flex items-center justify-center py-2 px-4 text-sm font-medium text-muted hover:bg-gray-100 rounded-md transition-colors">
                <Download size={16} className="mr-2" />
                Download Project
              </button>
              <button className="w-full flex items-center justify-center py-2 px-4 text-sm font-medium text-muted hover:bg-gray-100 rounded-md transition-colors">
                <Share2 size={16} className="mr-2" />
                Share Project
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoEditor