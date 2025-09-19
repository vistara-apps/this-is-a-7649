import React from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import VideoEditor from './pages/VideoEditor'
import MediaLibrary from './pages/MediaLibrary'
import CrossPromotion from './pages/CrossPromotion'
import Settings from './pages/Settings'

function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/editor" element={<VideoEditor />} />
        <Route path="/media" element={<MediaLibrary />} />
        <Route path="/promotion" element={<CrossPromotion />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </AppShell>
  )
}

export default App