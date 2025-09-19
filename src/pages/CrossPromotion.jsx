import React, { useState } from 'react'
import { Users, Share2, TrendingUp, Plus, Eye, Heart, MessageCircle } from 'lucide-react'

const CrossPromotion = () => {
  const [activeTab, setActiveTab] = useState('network')

  const mockCreators = [
    {
      id: 1,
      name: 'Sarah Johnson',
      avatar: '/api/placeholder/64/64',
      category: 'Lifestyle',
      followers: '125K',
      engagement: '8.5%',
      recentVideo: 'Morning Routine Tips',
      compatibility: 92
    },
    {
      id: 2,
      name: 'Tech Review Mike',
      avatar: '/api/placeholder/64/64',
      category: 'Technology',
      followers: '89K',
      engagement: '6.2%',
      recentVideo: 'Best Gadgets 2024',
      compatibility: 78
    },
    {
      id: 3,
      name: 'Fitness with Alex',
      avatar: '/api/placeholder/64/64',
      category: 'Fitness',
      followers: '203K',
      engagement: '9.1%',
      recentVideo: '10-Minute HIIT Workout',
      compatibility: 85
    }
  ]

  const mockPromotions = [
    {
      id: 1,
      creator: 'Sarah Johnson',
      video: 'My Latest Tutorial',
      platform: 'Instagram',
      views: 12500,
      engagement: 8.3,
      status: 'active',
      startDate: '2024-01-10'
    },
    {
      id: 2,
      creator: 'Tech Review Mike',
      video: 'Product Review Series',
      platform: 'YouTube',
      views: 8920,
      engagement: 6.7,
      status: 'completed',
      startDate: '2024-01-08'
    }
  ]

  const tabs = [
    { id: 'network', name: 'Creator Network' },
    { id: 'active', name: 'Active Promotions' },
    { id: 'analytics', name: 'Analytics' }
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text mb-2">Cross-Promotion Network</h1>
          <p className="text-muted">Connect with creators and expand your reach</p>
        </div>
        <button className="btn-primary flex items-center mt-4 sm:mt-0">
          <Plus size={20} className="mr-2" />
          Join Network
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted">Network Size</p>
              <p className="text-2xl font-bold text-text mt-2">1,247</p>
            </div>
            <Users size={24} className="text-primary" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted">Active Promotions</p>
              <p className="text-2xl font-bold text-text mt-2">8</p>
            </div>
            <Share2 size={24} className="text-accent" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted">Reach Increase</p>
              <p className="text-2xl font-bold text-text mt-2">+34%</p>
            </div>
            <TrendingUp size={24} className="text-green-600" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted">Partnerships</p>
              <p className="text-2xl font-bold text-text mt-2">15</p>
            </div>
            <Heart size={24} className="text-red-500" />
          </div>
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

      {/* Tab Content */}
      {activeTab === 'network' && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-6">Recommended Creators</h3>
          <div className="space-y-4">
            {mockCreators.map((creator) => (
              <div key={creator.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                    <Users size={24} className="text-gray-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text">{creator.name}</h4>
                    <p className="text-sm text-muted">{creator.category} • {creator.followers} followers</p>
                    <p className="text-sm text-muted">Latest: {creator.recentVideo}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center space-x-4 mb-2">
                    <div className="text-center">
                      <p className="text-sm font-medium text-text">{creator.engagement}</p>
                      <p className="text-xs text-muted">Engagement</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium text-primary">{creator.compatibility}%</p>
                      <p className="text-xs text-muted">Match</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="btn-secondary text-sm">
                      View Profile
                    </button>
                    <button className="btn-primary text-sm">
                      Connect
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'active' && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-6">Active Cross-Promotions</h3>
          <div className="space-y-4">
            {mockPromotions.map((promotion) => (
              <div key={promotion.id} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-text">{promotion.video}</h4>
                    <p className="text-sm text-muted">by {promotion.creator} on {promotion.platform}</p>
                  </div>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                    promotion.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {promotion.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="flex items-center justify-center mb-1">
                      <Eye size={16} className="text-primary mr-1" />
                      <span className="text-lg font-semibold">{promotion.views.toLocaleString()}</span>
                    </div>
                    <p className="text-xs text-muted">Views</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-center mb-1">
                      <TrendingUp size={16} className="text-accent mr-1" />
                      <span className="text-lg font-semibold">{promotion.engagement}%</span>
                    </div>
                    <p className="text-xs text-muted">Engagement</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-center mb-1">
                      <MessageCircle size={16} className="text-green-600 mr-1" />
                      <span className="text-lg font-semibold">+{Math.floor(promotion.views * 0.05)}</span>
                    </div>
                    <p className="text-xs text-muted">Comments</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-6">Cross-Promotion Analytics</h3>
          <div className="text-center py-12">
            <TrendingUp size={48} className="mx-auto text-gray-400 mb-4" />
            <h4 className="text-lg font-medium text-text mb-2">Analytics Dashboard</h4>
            <p className="text-muted">Detailed analytics and insights coming soon</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default CrossPromotion