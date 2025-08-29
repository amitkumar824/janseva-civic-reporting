import React, { useState } from 'react';
import { Search, Filter, Plus, Download, Eye, Edit, Flag, Check, Clock } from 'lucide-react';

const mockIssues = [
  {
    id: '10291',
    title: 'Large Garbage Dump Near School',
    description: 'Accumulated garbage causing health hazards near Government Primary School',
    location: 'Ranchi, Ward 4, Main Road',
    status: 'pending',
    priority: 'high',
    reportedOn: '2025-08-29',
    reportedBy: 'Rahul Kumar',
    assignedTo: 'Ward 4 Sanitation Team',
    department: 'Waste Management',
    estimatedResolution: '2025-09-02'
  },
  {
    id: '10302',
    title: 'Streetlight Not Working',
    description: 'Street light pole #45 has been non-functional for 2 weeks',
    location: 'Dhanbad, Sector 2, Bank More',
    status: 'resolved',
    priority: 'medium',
    reportedOn: '2025-08-28',
    reportedBy: 'Priya Singh',
    assignedTo: 'Electricity Department',
    department: 'Public Works',
    estimatedResolution: '2025-08-30'
  },
  {
    id: '10285',
    title: 'Road Pothole Causing Accidents',
    description: 'Large pothole on main road causing vehicle damage and accidents',
    location: 'Jamshedpur, Bistupur, Station Road',
    status: 'in-progress',
    priority: 'high',
    reportedOn: '2025-08-27',
    reportedBy: 'Municipal Officer',
    assignedTo: 'Roads & Transport Division',
    department: 'Infrastructure',
    estimatedResolution: '2025-09-05'
  }
];

const statusStyles = {
  pending: { bg: 'bg-orange-100', text: 'text-orange-800', icon: Clock },
  'in-progress': { bg: 'bg-blue-100', text: 'text-blue-800', icon: Edit },
  resolved: { bg: 'bg-green-100', text: 'text-green-800', icon: Check },
  escalated: { bg: 'bg-red-100', text: 'text-red-800', icon: Flag }
};

export default function Issues() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null);

  const filteredIssues = mockIssues.filter(issue => {
    if (searchTerm && !issue.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !issue.location.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !issue.id.includes(searchTerm)) return false;
    if (statusFilter !== 'all' && issue.status !== statusFilter) return false;
    if (priorityFilter !== 'all' && issue.priority !== priorityFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Reported Issues</h1>
          <p className="text-gray-600">Manage and track civic issue reports across Jharkhand</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={20} />
            <span>New Issue</span>
          </button>
          <button className="flex items-center space-x-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            <Download size={20} />
            <span>Export</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search issues..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-80"
              />
            </div>

            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="escalated">Escalated</option>
            </select>

            <select 
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Priority</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>

            <button className="flex items-center space-x-2 border border-gray-300 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter size={16} />
              <span>More Filters</span>
            </button>
          </div>
        </div>

        <div className="grid gap-4">
          {filteredIssues.map((issue) => {
            const StatusIcon = statusStyles[issue.status as keyof typeof statusStyles].icon;
            
            return (
              <div 
                key={issue.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-200 cursor-pointer"
                onClick={() => setSelectedIssue(selectedIssue === issue.id ? null : issue.id)}
              >
                <div className="flex items-start justify-between">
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
                    
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{issue.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{issue.description}</p>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>📍 {issue.location}</span>
                      <span>👤 {issue.reportedBy}</span>
                      <span>📅 {issue.reportedOn}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 ml-4">
                    <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Eye size={16} />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                      <Check size={16} />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <Flag size={16} />
                    </button>
                  </div>
                </div>

                {selectedIssue === issue.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-gray-700 mb-1">Assigned To</p>
                        <p className="text-sm text-gray-600">{issue.assignedTo}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700 mb-1">Department</p>
                        <p className="text-sm text-gray-600">{issue.department}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700 mb-1">Expected Resolution</p>
                        <p className="text-sm text-gray-600">{issue.estimatedResolution}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {filteredIssues.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No issues found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}