import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { type: 'Garbage/Waste', count: 89, color: '#059669' },
  { type: 'Roads/Transport', count: 67, color: '#3b82f6' },
  { type: 'Water Supply', count: 54, color: '#06b6d4' },
  { type: 'Lighting', count: 43, color: '#d97706' },
  { type: 'Drainage', count: 38, color: '#7c3aed' },
  { type: 'Other', count: 25, color: '#6b7280' },
];

export default function IssueTypeChart() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Issue Type Frequency</h2>
        <p className="text-sm text-gray-600">Most common types of civic issues reported</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis 
              type="number"
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis 
              type="category"
              dataKey="type"
              stroke="#6b7280"
              fontSize={12}
              width={100}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
              }}
              formatter={(value: number) => [`${value} issues`, 'Count']}
            />
            <Bar 
              dataKey="count" 
              radius={[0, 4, 4, 0]}
              fill={(entry) => entry.color || '#3b82f6'}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}