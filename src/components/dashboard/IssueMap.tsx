import React, { useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { Filter } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

const mockIssues = [
  { id: 1, lat: 23.3441, lng: 85.3096, title: 'Garbage Dump', type: 'waste', severity: 'high', location: 'Ranchi' },
  { id: 2, lat: 23.7957, lng: 86.4304, title: 'Streetlight Out', type: 'lighting', severity: 'medium', location: 'Dhanbad' },
  { id: 3, lat: 24.6340, lng: 84.9984, title: 'Road Pothole', type: 'roads', severity: 'low', location: 'Garhwa' },
  { id: 4, lat: 22.8046, lng: 86.2029, title: 'Water Leakage', type: 'water', severity: 'high', location: 'Jamshedpur' },
  { id: 5, lat: 24.7914, lng: 85.0002, title: 'Broken Drain', type: 'drainage', severity: 'medium', location: 'Palamu' },
];

const severityColors = {
  high: '#dc2626',
  medium: '#d97706', 
  low: '#059669',
};

export default function IssueMap() {
  const [selectedType, setSelectedType] = useState('all');
  const [selectedSeverity, setSelectedSeverity] = useState('all');

  const filteredIssues = mockIssues.filter(issue => {
    if (selectedType !== 'all' && issue.type !== selectedType) return false;
    if (selectedSeverity !== 'all' && issue.severity !== selectedSeverity) return false;
    return true;
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900">Issue Heat Map</h2>
        <div className="flex items-center space-x-3">
          <select 
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Types</option>
            <option value="waste">Waste Management</option>
            <option value="lighting">Lighting</option>
            <option value="roads">Roads</option>
            <option value="water">Water</option>
            <option value="drainage">Drainage</option>
          </select>
          
          <select 
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e.target.value)}
            className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Severities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>

          <button className="flex items-center space-x-1 text-sm text-gray-600 border border-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition-colors">
            <Filter size={16} />
            <span>Filter</span>
          </button>
        </div>
      </div>

      <div className="h-96 rounded-lg overflow-hidden border border-gray-200">
        <MapContainer
          center={[23.6102, 85.2799]}
          zoom={7}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          
          {filteredIssues.map((issue) => (
            <CircleMarker
              key={issue.id}
              center={[issue.lat, issue.lng]}
              radius={8}
              fillColor={severityColors[issue.severity]}
              color="#ffffff"
              weight={2}
              fillOpacity={0.8}
            >
              <Popup>
                <div className="p-2">
                  <h3 className="font-semibold text-gray-900">{issue.title}</h3>
                  <p className="text-sm text-gray-600">{issue.location}</p>
                  <p className="text-xs text-gray-500 mt-1 capitalize">
                    {issue.severity} Priority • {issue.type}
                  </p>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}