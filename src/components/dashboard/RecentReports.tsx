import React, { useState } from 'react';
import { ChevronDown, MoreHorizontal, Eye, Edit, Flag } from 'lucide-react';

const mockReports = [
  {
    id: '10291',
    title: 'Large Garbage Dump Near School',
    location: 'Ranchi, Ward 4',
    status: 'pending',
    reportedOn: 'Aug 29, 2025',
    assignedTo: 'Ward 4 Team',
    priority: 'high'
  },
  {
    id: '10302',
    title: 'Streetlight Not Working',
    location: 'Dhanbad, Sector 2',
    status: 'resolved',
    reportedOn: 'Aug 28, 2025',
    assignedTo: 'Electricity Dept',
    priority: 'medium'
  },
  {
    id: '10285',
    title: 'Road Pothole Causing Accidents',
    location: 'Jamshedpur, Bistupur',
    status: 'in-progress',
    reportedOn: 'Aug 27, 2025',
    assignedTo: 'Roads & Transport',
    priority: 'high'
  },
  {
    id: '10267',
    title: 'Water Pipeline Leakage',
    location: 'Bokaro, Steel City',
    status: 'escalated',
    reportedOn: 'Aug 26, 2025',
    assignedTo: 'Water Works Dept',
    priority: 'high'
  },
  {
    id: '10251',
    title: 'Broken Drain Cover',
    location: 'Deoghar, Temple Area',
    status: 'resolved',
    reportedOn: 'Aug 25, 2025',
    assignedTo: 'Municipal Corp',
    priority: 'low'
  }
];

const statusStyles = {
  pending: 'bg-orange-100 text-orange-800',
  'in-progress': 'bg-blue-100 text-blue-800',
  resolved: 'bg-green-100 text-green-800',
  escalated: 'bg-red-100 text-red-800'
};

const priorityStyles = {
  high: 'bg-red-100 text-red-800',
  medium: 'bg-yellow-100 text-yellow-800',
  low: 'bg-gray-100 text-gray-800'
};

export default function RecentReports() {
  const [showActions, setShowActions] = useState<string | null>(null);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Recent Reports</h2>
        <button className="flex items-center space-x-1 text-sm text-blue-600 hover:text-blue-700 font-medium">
          <span>View All</span>
          <ChevronDown size={16} />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-600">Issue ID</th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-600">Title</th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-600">Location</th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-600">Status</th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-600">Priority</th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-600">Reported On</th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-600">Assigned To</th>
              <th className="text-right py-3 px-2 text-sm font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockReports.map((report) => (
              <tr key={report.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="py-4 px-2">
                  <span className="text-sm font-medium text-blue-600">#{report.id}</span>
                </td>
                <td className="py-4 px-2">
                  <div className="text-sm font-medium text-gray-900">{report.title}</div>
                </td>
                <td className="py-4 px-2">
                  <span className="text-sm text-gray-600">{report.location}</span>
                </td>
                <td className="py-4 px-2">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${statusStyles[report.status as keyof typeof statusStyles]}`}>
                    {report.status.charAt(0).toUpperCase() + report.status.slice(1).replace('-', ' ')}
                  </span>
                </td>
                <td className="py-4 px-2">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${priorityStyles[report.priority as keyof typeof priorityStyles]}`}>
                    {report.priority.charAt(0).toUpperCase() + report.priority.slice(1)}
                  </span>
                </td>
                <td className="py-4 px-2">
                  <span className="text-sm text-gray-600">{report.reportedOn}</span>
                </td>
                <td className="py-4 px-2">
                  <span className="text-sm text-gray-600">{report.assignedTo}</span>
                </td>
                <td className="py-4 px-2 text-right">
                  <div className="relative">
                    <button
                      onClick={() => setShowActions(showActions === report.id ? null : report.id)}
                      className="p-1 rounded-md text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <MoreHorizontal size={16} />
                    </button>
                    
                    {showActions === report.id && (
                      <div className="absolute right-0 top-8 w-40 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
                        <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center">
                          <Eye size={14} className="mr-2" />
                          View Details
                        </button>
                        <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center">
                          <Edit size={14} className="mr-2" />
                          Reassign
                        </button>
                        <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center">
                          <Flag size={14} className="mr-2" />
                          Escalate
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}