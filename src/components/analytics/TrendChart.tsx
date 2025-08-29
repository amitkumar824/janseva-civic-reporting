import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Aug 22', reported: 45, resolved: 38 },
  { name: 'Aug 23', reported: 52, resolved: 41 },
  { name: 'Aug 24', reported: 38, resolved: 45 },
  { name: 'Aug 25', reported: 67, resolved: 52 },
  { name: 'Aug 26', reported: 71, resolved: 58 },
  { name: 'Aug 27', reported: 44, resolved: 49 },
  { name: 'Aug 28', reported: 59, resolved: 55 },
  { name: 'Aug 29', reported: 63, resolved: 47 },
];

export default function TrendChart() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Issue Trends Over Time</h2>
        <p className="text-sm text-gray-600">Daily comparison of reported vs resolved issues</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis 
              dataKey="name" 
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="reported" 
              stroke="#3b82f6" 
              strokeWidth={3}
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
              name="Reported"
            />
            <Line 
              type="monotone" 
              dataKey="resolved" 
              stroke="#059669" 
              strokeWidth={3}
              dot={{ fill: '#059669', strokeWidth: 2, r: 4 }}
              name="Resolved"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}