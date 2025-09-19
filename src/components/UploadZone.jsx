import React, { useState, useRef } from 'react'
import { Upload, File, X } from 'lucide-react'

const UploadZone = ({ onUpload }) => {
  const [isDragOver, setIsDragOver] = useState(false)
  const fileInputRef = useRef()

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragOver(false)
    
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      onUpload(files)
    }
  }

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files)
    if (files.length > 0) {
      onUpload(files)
    }
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Upload Your Assets</h3>
      
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer
          ${isDragOver 
            ? 'border-primary bg-primary bg-opacity-5' 
            : 'border-gray-300 hover:border-primary hover:bg-primary hover:bg-opacity-5'
          }
        `}
        onClick={() => fileInputRef.current?.click()}
      >
        <Upload size={48} className="mx-auto text-gray-400 mb-4" />
        <h4 className="text-lg font-medium text-text mb-2">
          Drop your files here, or click to browse
        </h4>
        <p className="text-muted mb-4">
          Support for videos, images, and audio files
        </p>
        <div className="flex flex-wrap justify-center gap-2 text-xs text-muted">
          <span className="bg-gray-100 px-2 py-1 rounded">MP4</span>
          <span className="bg-gray-100 px-2 py-1 rounded">MOV</span>
          <span className="bg-gray-100 px-2 py-1 rounded">JPG</span>
          <span className="bg-gray-100 px-2 py-1 rounded">PNG</span>
          <span className="bg-gray-100 px-2 py-1 rounded">MP3</span>
          <span className="bg-gray-100 px-2 py-1 rounded">WAV</span>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="video/*,image/*,audio/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      <div className="mt-6 text-sm text-muted">
        <h4 className="font-medium mb-2">Tips for best results:</h4>
        <ul className="space-y-1 list-disc list-inside">
          <li>Use high-resolution images (1080p or higher)</li>
          <li>Keep video clips under 2 minutes for faster processing</li>
          <li>Include variety in your content (videos, images, text)</li>
          <li>Add background music to enhance engagement</li>
        </ul>
      </div>
    </div>
  )
}

export default UploadZone