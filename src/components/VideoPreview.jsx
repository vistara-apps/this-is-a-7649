import React, { useState } from 'react'
import { Play, Pause, Volume2, VolumeX, Maximize, Download } from 'lucide-react'

const VideoPreview = ({ project }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const duration = 45 // Mock duration in seconds

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Video Preview</h3>
      
      {project.assets.length === 0 ? (
        <div className="bg-gray-100 rounded-lg p-12 text-center">
          <div className="text-gray-400 mb-4">
            <Play size={48} className="mx-auto" />
          </div>
          <h4 className="text-lg font-medium text-text mb-2">No assets to preview</h4>
          <p className="text-muted">Upload some assets to see your video preview</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Video Player */}
          <div className="relative bg-black rounded-lg overflow-hidden">
            <div className="aspect-video flex items-center justify-center bg-gray-900">
              <div className="text-center text-white">
                <Play size={48} className="mx-auto mb-4 opacity-75" />
                <p className="text-lg mb-2">Generated Video Preview</p>
                <p className="text-sm opacity-75">
                  {project.assets.length} assets • {project.layout} layout
                </p>
              </div>
            </div>
            
            {/* Video Controls Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
              <div className="flex items-center space-x-4 text-white">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-colors"
                >
                  {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                </button>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-2 text-sm">
                    <span>{formatTime(currentTime)}</span>
                    <div className="flex-1 bg-white bg-opacity-20 rounded-full h-1 relative">
                      <div 
                        className="bg-primary h-1 rounded-full"
                        style={{ width: `${(currentTime / duration) * 100}%` }}
                      />
                    </div>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>
                
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
                >
                  {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                
                <button className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors">
                  <Maximize size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Video Info */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <label className="font-medium text-muted">Resolution</label>
              <p className="text-text">1920x1080 (Full HD)</p>
            </div>
            <div>
              <label className="font-medium text-muted">Format</label>
              <p className="text-text">MP4 (H.264)</p>
            </div>
            <div>
              <label className="font-medium text-muted">Duration</label>
              <p className="text-text">{formatTime(duration)}</p>
            </div>
            <div>
              <label className="font-medium text-muted">File Size</label>
              <p className="text-text">~15.2 MB</p>
            </div>
          </div>

          {/* Asset Timeline */}
          <div>
            <h4 className="font-medium mb-3">Timeline</h4>
            <div className="space-y-2">
              {project.assets.map((asset, index) => (
                <div key={asset.id} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                  <div className="w-12 h-8 bg-gray-200 rounded flex items-center justify-center">
                    <span className="text-xs font-medium">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium truncate">{asset.name}</p>
                    <p className="text-xs text-muted capitalize">{asset.type}</p>
                  </div>
                  <div className="text-xs text-muted">
                    {formatTime(index * 5)} - {formatTime((index + 1) * 5)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Export Options */}
          <div className="border-t pt-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium mb-1">Ready to export?</h4>
                <p className="text-sm text-muted">Your video is ready for download</p>
              </div>
              <button className="btn-primary flex items-center">
                <Download size={20} className="mr-2" />
                Download Video
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default VideoPreview