import React, { useState } from 'react';
import { Download, Calendar, Filter, FileText, BarChart3, Building2 } from 'lucide-react';

const exportOptions = [
  {
    type: 'issues',
    title: 'Issues Report',
    description: 'Complete list of all reported issues with details',
    icon: FileText,
    formats: ['CSV', 'Excel', 'PDF']
  },
  {
    type: 'analytics',
    title: 'Analytics Summary',
    description: 'Statistical analysis and performance metrics',
    icon: BarChart3,
    formats: ['PDF', 'Excel']
  },
  {
    type: 'departments',
    title: 'Department Performance',
    description: 'Department-wise performance and resolution metrics',
    icon: Building2,
    formats: ['CSV', 'Excel', 'PDF']
  }
];

export default function Export() {
  const [selectedDateRange, setSelectedDateRange] = useState('last-30-days');
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Export Reports</h1>
        <p className="text-gray-600">Generate and download comprehensive reports and analytics</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Export Configuration</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar size={16} className="inline mr-1" />
              Date Range
            </label>
            <select 
              value={selectedDateRange}
              onChange={(e) => setSelectedDateRange(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="last-7-days">Last 7 Days</option>
              <option value="last-30-days">Last 30 Days</option>
              <option value="last-90-days">Last 90 Days</option>
              <option value="this-year">This Year</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Filter size={16} className="inline mr-1" />
              Department Filter
            </label>
            <select 
              multiple
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 h-20"
            >
              <option value="waste">Waste Management</option>
              <option value="pwd">Public Works</option>
              <option value="water">Water Supply</option>
              <option value="electricity">Electricity</option>
            </select>
          </div>
        </div>

        <div className="grid gap-6">
          {exportOptions.map((option) => (
            <div key={option.type} className="border border-gray-200 rounded-lg p-6 hover:shadow-sm transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <option.icon className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{option.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{option.description}</p>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-medium text-gray-500">Available formats:</span>
                      {option.formats.map((format) => (
                        <span key={format} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                          {format}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col space-y-2">
                  {option.formats.map((format) => (
                    <button
                      key={format}
                      className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      <Download size={16} />
                      <span>Export {format}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">Export Guidelines</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Reports are generated in real-time based on current data</li>
          <li>• Large exports may take a few minutes to process</li>
          <li>• All exports include timestamp and generation metadata</li>
          <li>• CSV files use UTF-8 encoding for proper character support</li>
        </ul>
      </div>
    </div>
  );
}