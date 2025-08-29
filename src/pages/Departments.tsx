import React, { useState } from 'react';
import { Search, Plus, Users, Building2, Phone, Mail } from 'lucide-react';

const departments = [
  {
    id: 1,
    name: 'Waste Management Department',
    head: 'Dr. Rajesh Kumar',
    phone: '+91 9234567890',
    email: 'waste@jharkhand.gov.in',
    teamSize: 45,
    activeIssues: 23,
    avgResolutionTime: '3.2 days',
    performance: 92
  },
  {
    id: 2,
    name: 'Public Works Department',
    head: 'Eng. Priya Sharma',
    phone: '+91 9345678901',
    email: 'pwd@jharkhand.gov.in',
    teamSize: 67,
    activeIssues: 31,
    avgResolutionTime: '5.8 days',
    performance: 78
  },
  {
    id: 3,
    name: 'Water Supply Department',
    head: 'Mr. Amit Singh',
    phone: '+91 9456789012',
    email: 'water@jharkhand.gov.in',
    teamSize: 38,
    activeIssues: 19,
    avgResolutionTime: '4.1 days',
    performance: 85
  },
  {
    id: 4,
    name: 'Electricity Department',
    head: 'Eng. Sunita Devi',
    phone: '+91 9567890123',
    email: 'power@jharkhand.gov.in',
    teamSize: 52,
    activeIssues: 15,
    avgResolutionTime: '2.9 days',
    performance: 94
  }
];

export default function Departments() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDepartments = departments.filter(dept =>
    dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.head.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Departments & Teams</h1>
          <p className="text-gray-600">Manage departments, teams, and their performance metrics</p>
        </div>
        
        <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <Plus size={20} />
          <span>Add Department</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search departments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-80"
            />
          </div>
        </div>

        <div className="grid gap-6">
          {filteredDepartments.map((dept) => (
            <div key={dept.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Building2 className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{dept.name}</h3>
                      <p className="text-sm text-gray-600">Head: {dept.head}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-center mb-1">
                        <Users className="text-gray-600" size={20} />
                      </div>
                      <p className="text-lg font-semibold text-gray-900">{dept.teamSize}</p>
                      <p className="text-xs text-gray-600">Team Members</p>
                    </div>

                    <div className="text-center p-3 bg-orange-50 rounded-lg">
                      <p className="text-lg font-semibold text-orange-600">{dept.activeIssues}</p>
                      <p className="text-xs text-gray-600">Active Issues</p>
                    </div>

                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <p className="text-lg font-semibold text-blue-600">{dept.avgResolutionTime}</p>
                      <p className="text-xs text-gray-600">Avg Resolution</p>
                    </div>

                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="text-lg font-semibold text-green-600">{dept.performance}%</p>
                      <p className="text-xs text-gray-600">Performance</p>
                    </div>
                  </div>
                </div>

                <div className="text-right space-y-2">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Phone size={14} />
                    <span>{dept.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Mail size={14} />
                    <span>{dept.email}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}