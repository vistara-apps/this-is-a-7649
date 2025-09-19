import React, { useState } from 'react'
import { Sparkles, TrendingUp, Target, Copy, RefreshCw } from 'lucide-react'

const OptimizationPanel = ({ optimization }) => {
  const [activeTab, setActiveTab] = useState('title')

  const optimizationTabs = [
    { id: 'title', name: 'Title', icon: Target },
    { id: 'tags', name: 'Tags', icon: TrendingUp },
    { id: 'insights', name: 'Insights', icon: Sparkles }
  ]

  const handleCopyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    // In a real app, you'd show a toast notification here
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Content Optimization</h3>
        {optimization.score > 0 && (
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted">Optimization Score:</span>
            <div className="flex items-center">
              <span className="text-2xl font-bold text-primary">{optimization.score}</span>
              <span className="text-muted">/100</span>
            </div>
          </div>
        )}
      </div>

      {optimization.score === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Sparkles size={48} className="mx-auto" />
          </div>
          <h4 className="text-lg font-medium text-text mb-2">Generate video first</h4>
          <p className="text-muted">Complete video generation to see optimization suggestions</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Score Visualization */}
          <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold">Performance Prediction</h4>
              <div className="text-right">
                <div className="text-2xl font-bold">{optimization.score}%</div>
                <div className="text-sm opacity-90">Engagement Score</div>
              </div>
            </div>
            <div className="w-full bg-white bg-opacity-20 rounded-full h-2">
              <div 
                className="bg-white h-2 rounded-full transition-all duration-500"
                style={{ width: `${optimization.score}%` }}
              />
            </div>
            <p className="mt-3 text-sm opacity-90">
              Your video has strong potential for engagement based on current trends and best practices.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            {optimizationTabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex-1 flex items-center justify-center py-2 px-4 text-sm font-medium rounded-md transition-colors
                    ${activeTab === tab.id 
                      ? 'bg-white text-primary shadow-sm' 
                      : 'text-muted hover:text-text'
                    }
                  `}
                >
                  <Icon size={16} className="mr-2" />
                  {tab.name}
                </button>
              )
            })}
          </div>

          {/* Tab Content */}
          {activeTab === 'title' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Suggested Titles</h4>
                <button className="text-primary hover:text-opacity-80 text-sm font-medium flex items-center">
                  <RefreshCw size={16} className="mr-1" />
                  Regenerate
                </button>
              </div>
              
              <div className="space-y-3">
                {optimization.titleSuggestions.map((title, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-text mb-2">{title}</p>
                        <div className="flex items-center space-x-4 text-sm text-muted">
                          <span>Engagement: {85 - index * 5}%</span>
                          <span>SEO Score: {90 - index * 3}/100</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleCopyToClipboard(title)}
                        className="ml-3 p-2 text-gray-500 hover:text-gray-700 rounded-md hover:bg-gray-100"
                      >
                        <Copy size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'tags' && (
            <div className="space-y-4">
              <h4 className="font-medium">Recommended Tags</h4>
              <div className="flex flex-wrap gap-2">
                {optimization.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="inline-flex items-center px-3 py-1 bg-primary bg-opacity-10 text-primary rounded-full text-sm font-medium cursor-pointer hover:bg-opacity-20 transition-colors"
                  >
                    #{tag}
                    <button
                      onClick={() => handleCopyToClipboard(`#${tag}`)}
                      className="ml-2 text-primary hover:text-opacity-80"
                    >
                      <Copy size={12} />
                    </button>
                  </span>
                ))}
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h5 className="font-medium text-blue-900 mb-2">Tag Strategy Tips</h5>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Use 3-5 relevant tags for optimal reach</li>
                  <li>• Mix trending and niche-specific tags</li>
                  <li>• Avoid overused generic tags</li>
                  <li>• Research your audience's preferred hashtags</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'insights' && (
            <div className="space-y-4">
              <h4 className="font-medium">AI Insights & Recommendations</h4>
              
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                    <div>
                      <h5 className="font-medium text-green-900 mb-1">Strong Visual Appeal</h5>
                      <p className="text-sm text-green-800">Your video assets have high visual quality and good contrast, which typically leads to better engagement.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3"></div>
                    <div>
                      <h5 className="font-medium text-yellow-900 mb-1">Consider Audio Enhancement</h5>
                      <p className="text-sm text-yellow-800">Adding background music or sound effects could increase retention by up to 25%.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                    <div>
                      <h5 className="font-medium text-blue-900 mb-1">Optimal Length</h5>
                      <p className="text-sm text-blue-800">Your video length of 45 seconds is perfect for social media platforms and maintains viewer attention.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h5 className="font-medium mb-3">Performance Predictions</h5>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">8.5K</div>
                    <div className="text-sm text-muted">Est. Views</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-accent">340</div>
                    <div className="text-sm text-muted">Est. Shares</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">12%</div>
                    <div className="text-sm text-muted">Engagement Rate</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default OptimizationPanel