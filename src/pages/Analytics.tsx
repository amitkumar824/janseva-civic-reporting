import React from 'react';
import TrendChart from '../components/analytics/TrendChart';
import DepartmentMetrics from '../components/analytics/DepartmentMetrics';
import IssueTypeChart from '../components/analytics/IssueTypeChart';
import EngagementMetrics from '../components/analytics/EngagementMetrics';

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics & Insights</h1>
        <p className="text-gray-600">Comprehensive analysis of civic issue management and citizen engagement</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <TrendChart />
        <DepartmentMetrics />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <IssueTypeChart />
        <EngagementMetrics />
      </div>
    </div>
  );
}