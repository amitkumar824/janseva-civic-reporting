import React from 'react';
import { ThumbsUp, MessageCircle, Share2, TrendingUp } from 'lucide-react';

const metrics = [
  { label: 'Total Upvotes', value: '3,247', change: '+24%', icon: ThumbsUp, color: 'blue' },
  { label: 'Comments', value: '1,856', change: '+15%', icon: MessageCircle, color: 'green' },
  { label: 'Issues Shared', value: '892', change: '+8%', icon: Share2, color: 'purple' },
  { label: 'Citizen Engagement', value: '89%', change: '+12%', icon: TrendingUp, color: 'orange' },
];

const colorClasses = {
  blue: { bg: 'bg-blue-500', text: 'text-blue-600' },
  green: { bg: 'bg-green-500', text: 'text-green-600' },
  purple: { bg: 'bg-purple-500', text: 'text-purple-600' },
  orange: { bg: 'bg-orange-500', text: 'text-orange-600' },
};

export default function EngagementMetrics() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Citizen Engagement</h2>
        <p className="text-sm text-gray-600">Community interaction and participation metrics</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric, index) => (
          <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-lg bg-opacity-10 ${colorClasses[metric.color as keyof typeof colorClasses].bg} bg-opacity-10`}>
                <metric.icon 
                  size={20} 
                  className={colorClasses[metric.color as keyof typeof colorClasses].text} 
                />
              </div>
              <span className="text-xs font-medium text-green-600">{metric.change}</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</p>
              <p className="text-sm text-gray-600">{metric.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="text-sm font-semibold text-blue-900 mb-2">Key Insights</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Citizen engagement has increased by 12% this week</li>
          <li>• Most active districts: Ranchi, Dhanbad, Jamshedpur</li>
          <li>• Peak reporting hours: 9-11 AM and 6-8 PM</li>
        </ul>
      </div>
    </div>
  );
}