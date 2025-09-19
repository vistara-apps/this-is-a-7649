import React, { useState } from 'react'
import { User, Bell, CreditCard, Shield, Download, Trash2 } from 'lucide-react'

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile')
  const [notifications, setNotifications] = useState({
    videoComplete: true,
    weeklyReport: true,
    promotionalEmails: false,
    crossPromotion: true
  })

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'billing', name: 'Billing', icon: CreditCard },
    { id: 'privacy', name: 'Privacy', icon: Shield },
  ]

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-text mb-8">Settings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors
                    ${activeTab === tab.id 
                      ? 'bg-primary text-white' 
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <Icon size={20} className="mr-3" />
                  {tab.name}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <div className="card space-y-6">
              <h2 className="text-xl font-semibold">Profile Settings</h2>
              
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center">
                  <User size={32} className="text-gray-400" />
                </div>
                <div>
                  <button className="btn-secondary">Change Avatar</button>
                  <p className="text-sm text-muted mt-2">JPG, PNG or GIF. Max size 2MB.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">First Name</label>
                  <input 
                    type="text" 
                    defaultValue="John"
                    className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Last Name</label>
                  <input 
                    type="text" 
                    defaultValue="Doe"
                    className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-text mb-2">Email</label>
                  <input 
                    type="email" 
                    defaultValue="john@example.com"
                    className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-text mb-2">Bio</label>
                  <textarea 
                    rows="3"
                    defaultValue="Content creator focused on technology and lifestyle videos."
                    className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button className="btn-primary">Save Changes</button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card space-y-6">
              <h2 className="text-xl font-semibold">Notification Preferences</h2>
              
              <div className="space-y-4">
                {Object.entries(notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0">
                    <div>
                      <h4 className="font-medium text-text">
                        {key === 'videoComplete' && 'Video Processing Complete'}
                        {key === 'weeklyReport' && 'Weekly Performance Report'}
                        {key === 'promotionalEmails' && 'Promotional Emails'}
                        {key === 'crossPromotion' && 'Cross-Promotion Opportunities'}
                      </h4>
                      <p className="text-sm text-muted">
                        {key === 'videoComplete' && 'Get notified when your videos finish processing'}
                        {key === 'weeklyReport' && 'Receive weekly analytics and insights'}
                        {key === 'promotionalEmails' && 'Marketing emails about new features and offers'}
                        {key === 'crossPromotion' && 'Notifications about potential collaboration opportunities'}
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={value}
                        onChange={(e) => setNotifications(prev => ({ ...prev, [key]: e.target.checked }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
              {/* Current Plan */}
              <div className="card">
                <h2 className="text-xl font-semibold mb-4">Current Plan</h2>
                <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-6 text-white mb-6">
                  <h3 className="text-lg font-semibold mb-2">Free Plan</h3>
                  <p className="opacity-90 mb-4">3 videos per month • Basic features • Community support</p>
                  <button className="bg-white text-primary px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                    Upgrade to Pro
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border border-gray-200 rounded-lg p-6">
                    <h4 className="text-lg font-semibold mb-2">Pro Plan</h4>
                    <div className="text-3xl font-bold text-primary mb-4">$29<span className="text-lg text-muted">/mo</span></div>
                    <ul className="space-y-2 text-sm text-muted mb-6">
                      <li>• 50 videos per month</li>
                      <li>• Advanced AI optimization</li>
                      <li>• Premium media library</li>
                      <li>• Priority support</li>
                    </ul>
                    <button className="w-full btn-primary">Choose Pro</button>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-6">
                    <h4 className="text-lg font-semibold mb-2">Agency Plan</h4>
                    <div className="text-3xl font-bold text-accent mb-4">$99<span className="text-lg text-muted">/mo</span></div>
                    <ul className="space-y-2 text-sm text-muted mb-6">
                      <li>• Unlimited videos</li>
                      <li>• Team collaboration</li>
                      <li>• White-label options</li>
                      <li>• Dedicated support</li>
                    </ul>
                    <button className="w-full btn-secondary">Choose Agency</button>
                  </div>
                </div>
              </div>

              {/* Usage */}
              <div className="card">
                <h3 className="text-lg font-semibold mb-4">Usage This Month</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Videos Generated</span>
                      <span>2 / 3</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: '66%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Storage Used</span>
                      <span>1.2 GB / 5 GB</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-accent h-2 rounded-full" style={{ width: '24%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="card space-y-6">
              <h2 className="text-xl font-semibold">Privacy & Security</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-4">Data & Privacy</h3>
                  <div className="space-y-3">
                    <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center">
                        <Download size={20} className="text-gray-600 mr-3" />
                        <div className="text-left">
                          <p className="font-medium">Download Your Data</p>
                          <p className="text-sm text-muted">Get a copy of all your data</p>
                        </div>
                      </div>
                    </button>
                    
                    <button className="w-full flex items-center justify-between p-4 border border-red-200 rounded-lg hover:bg-red-50 transition-colors text-red-600">
                      <div className="flex items-center">
                        <Trash2 size={20} className="mr-3" />
                        <div className="text-left">
                          <p className="font-medium">Delete Account</p>
                          <p className="text-sm text-red-500">Permanently delete your account and all data</p>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4">Account Security</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">Change Password</label>
                      <div className="space-y-3">
                        <input 
                          type="password" 
                          placeholder="Current password"
                          className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                        <input 
                          type="password" 
                          placeholder="New password"
                          className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                        <input 
                          type="password" 
                          placeholder="Confirm new password"
                          className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                      </div>
                      <button className="btn-primary mt-3">Update Password</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Settings