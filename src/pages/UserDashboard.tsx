import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { MapPin, Plus, Camera, ThumbsUp, MessageCircle, Clock, CheckCircle, AlertTriangle, LogOut } from 'lucide-react';

const userIssues = [
  {
    id: '10291',
    title: 'Broken Streetlight on Main Road',
    description: 'The streetlight near the bus stop has been broken for over a week, making it unsafe for pedestrians at night.',
    location: 'Ranchi, Main Road, Bus Stop Area',
    status: 'in-progress',
    priority: 'medium',
    reportedOn: '2025-08-25',
    upvotes: 12,
    comments: 3,
    images: 2
  },
  {
    id: '10285',
    title: 'Garbage Collection Missed',
    description: 'Garbage has not been collected from our area for the past 3 days, causing hygiene issues.',
    location: 'Dhanbad, Sector 4, Residential Area',
    status: 'pending',
    priority: 'high',
    reportedOn: '2025-08-27',
    upvotes: 8,
    comments: 1,
    images: 1
  },
  {
    id: '10267',
    title: 'Water Supply Disruption',
    description: 'No water supply for the past 2 days in our locality.',
    location: 'Jamshedpur, Bistupur Area',
    status: 'resolved',
    priority: 'high',
    reportedOn: '2025-08-20',
    upvotes: 15,
    comments: 5,
    images: 0
  }
];

const statusStyles = {
  pending: { bg: 'bg-orange-100', text: 'text-orange-800', icon: Clock },
  'in-progress': { bg: 'bg-blue-100', text: 'text-blue-800', icon: AlertTriangle },
  resolved: { bg: 'bg-green-100', text: 'text-green-800', icon: CheckCircle }
};

export default function UserDashboard() {
  const { user, logout } = useAuth();
  const [showNewIssueForm, setShowNewIssueForm] = useState(false);
  const [newIssue, setNewIssue] = useState({
    title: '',
    description: '',
    location: '',
    category: 'waste'
  });

  const handleSubmitIssue = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to an API
    console.log('New issue submitted:', newIssue);
    setShowNewIssueForm(false);
    setNewIssue({ title: '', description: '', location: '', category: 'waste' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                J
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">Civic Issues Portal</h1>
                <p className="text-sm text-gray-600">Welcome back, {user?.name}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowNewIssueForm(true)}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus size={20} />
                <span>Report Issue</span>
              </button>
              
              <button
                onClick={logout}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/60 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Reports</p>
                <p className="text-2xl font-bold text-gray-900">3</p>
              </div>
              <MapPin className="text-blue-600" size={24} />
            </div>
          </div>
          
          <div className="bg-white/60 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Resolved</p>
                <p className="text-2xl font-bold text-green-600">1</p>
              </div>
              <CheckCircle className="text-green-600" size={24} />
            </div>
          </div>
          
          <div className="bg-white/60 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-blue-600">1</p>
              </div>
              <AlertTriangle className="text-blue-600" size={24} />
            </div>
          </div>
          
          <div className="bg-white/60 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-orange-600">1</p>
              </div>
              <Clock className="text-orange-600" size={24} />
            </div>
          </div>
        </div>

        {/* My Issues */}
        <div className="bg-white/60 backdrop-blur-md rounded-xl border border-white/20 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">My Reported Issues</h2>
          
          <div className="space-y-4">
            {userIssues.map((issue) => {
              const StatusIcon = statusStyles[issue.status as keyof typeof statusStyles].icon;
              
              return (
                <div key={issue.id} className="bg-white/50 rounded-lg p-6 border border-white/30 hover:shadow-md transition-all duration-200">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="text-sm font-medium text-blue-600">#{issue.id}</span>
                        <span className={`inline-flex items-center space-x-1 px-2 py-1 text-xs font-medium rounded-full ${statusStyles[issue.status as keyof typeof statusStyles].bg} ${statusStyles[issue.status as keyof typeof statusStyles].text}`}>
                          <StatusIcon size={12} />
                          <span>{issue.status.charAt(0).toUpperCase() + issue.status.slice(1).replace('-', ' ')}</span>
                        </span>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          issue.priority === 'high' ? 'bg-red-100 text-red-800' :
                          issue.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {issue.priority.toUpperCase()}
                        </span>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{issue.title}</h3>
                      <p className="text-gray-600 mb-3">{issue.description}</p>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                        <span>📍 {issue.location}</span>
                        <span>📅 {issue.reportedOn}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center space-x-4">
                      <button className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors">
                        <ThumbsUp size={16} />
                        <span>{issue.upvotes}</span>
                      </button>
                      <button className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors">
                        <MessageCircle size={16} />
                        <span>{issue.comments}</span>
                      </button>
                      {issue.images > 0 && (
                        <span className="flex items-center space-x-1 text-gray-600">
                          <Camera size={16} />
                          <span>{issue.images}</span>
                        </span>
                      )}
                    </div>
                    
                    <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                      View Details
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* New Issue Modal */}
      {showNewIssueForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 max-w-2xl w-full border border-white/20">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Report New Issue</h2>
            
            <form onSubmit={handleSubmitIssue} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Issue Title</label>
                <input
                  type="text"
                  required
                  value={newIssue.title}
                  onChange={(e) => setNewIssue(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Brief description of the issue"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={newIssue.category}
                  onChange={(e) => setNewIssue(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="waste">Waste Management</option>
                  <option value="roads">Roads & Transport</option>
                  <option value="water">Water Supply</option>
                  <option value="lighting">Street Lighting</option>
                  <option value="drainage">Drainage</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  required
                  value={newIssue.location}
                  onChange={(e) => setNewIssue(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Specific location or address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  required
                  rows={4}
                  value={newIssue.description}
                  onChange={(e) => setNewIssue(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Detailed description of the issue"
                />
              </div>

              <div className="flex items-center justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setShowNewIssueForm(false)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}