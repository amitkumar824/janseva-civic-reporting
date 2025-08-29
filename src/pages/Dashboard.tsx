import React from 'react';
import StatisticsCards from '../components/dashboard/StatisticsCards';
import IssueMap from '../components/dashboard/IssueMap';
import RecentReports from '../components/dashboard/RecentReports';
import StatusChart from '../components/dashboard/StatusChart';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">Real-time insights into civic issue management across Jharkhand</p>
      </div>

      <StatisticsCards />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <IssueMap />
        </div>
        <div>
          <StatusChart />
        </div>
      </div>

      <RecentReports />
    </div>
  );
}