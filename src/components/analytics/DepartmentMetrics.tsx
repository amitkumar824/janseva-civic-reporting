import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { department: 'Waste Mgmt', avgTime: 3.2, issues: 45 },
  { department: 'Public Works', avgTime: 5.8, issues: 32 },
  { department: 'Water Dept', avgTime: 4.1, issues: 28 },
  { department: 'Transport', avgTime: 7.2, issues: 19 },
  { department: 'Electricity', avgTime: 2.9, issues: 23 },
];

export default function DepartmentMetrics() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Department Performance</h2>
        <p className="text-sm text-gray-600">Average resolution time by department (in days)</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis 
              dataKey="department" 
              stroke="#6b7280"
              fontSize={12}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
              label={{ value: 'Days', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
              }}
              formatter={(value: number, name: string) => [
                `${value} days`, 
                name === 'avgTime' ? 'Avg Resolution Time' : 'Total Issues'
              ]}
            />
            <Bar 
              dataKey="avgTime" 
              fill="#3b82f6" 
              radius={[4, 4, 0, 0]}
              name="avgTime"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}