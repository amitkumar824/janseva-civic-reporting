import React from 'react';
import { MapPin, CheckCircle, Clock, Timer } from 'lucide-react';

const stats = [
  {
    title: 'Total Issues Reported',
    value: '1,247',
    change: '+12%',
    changeType: 'increase' as const,
    icon: MapPin,
    color: 'blue',
  },
  {
    title: 'Resolved Issues',
    value: '892',
    change: '+18%',
    changeType: 'increase' as const,
    icon: CheckCircle,
    color: 'green',
  },
  {
    title: 'Pending Issues',
    value: '287',
    change: '-8%',
    changeType: 'decrease' as const,
    icon: Clock,
    color: 'orange',
  },
  {
    title: 'Avg Resolution Time',
    value: '4.2 days',
    change: '-15%',
    changeType: 'decrease' as const,
    icon: Timer,
    color: 'purple',
  },
];

const colorClasses = {
  blue: 'bg-blue-500 text-blue-600',
  green: 'bg-green-500 text-green-600',
  orange: 'bg-orange-500 text-orange-600',
  purple: 'bg-purple-500 text-purple-600',
};

export default function StatisticsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
            <div className={`p-3 rounded-lg bg-opacity-10 ${colorClasses[stat.color].split(' ')[0]} bg-opacity-10`}>
              <stat.icon 
                size={24} 
                className={colorClasses[stat.color].split(' ')[1]} 
              />
            </div>
          </div>
          <div className="mt-4">
            <span 
              className={`text-sm font-medium ${
                stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {stat.change}
            </span>
            <span className="text-sm text-gray-500 ml-1">from last week</span>
          </div>
        </div>
      ))}
    </div>
  );
}