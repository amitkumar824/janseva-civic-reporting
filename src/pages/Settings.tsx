import React, { useState } from 'react';
import { Bell, Globe, Shield, Database, Users, Mail } from 'lucide-react';

export default function Settings() {
  const [notifications, setNotifications] = useState({
    newIssues: true,
    escalations: true,
    resolutions: false,
    dailyReports: true
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings & Configuration</h1>
        <p className="text-gray-600">Manage system preferences and administrative settings</p>
      </div>

      <div className="grid gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Bell className="text-blue-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">Notification Settings</h2>
          </div>

          <div className="space-y-4">
            {Object.entries(notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </p>
                  <p className="text-sm text-gray-600">
                    {key === 'newIssues' && 'Get notified when new issues are reported'}
                    {key === 'escalations' && 'Get notified when issues are escalated'}
                    {key === 'resolutions' && 'Get notified when issues are resolved'}
                    {key === 'dailyReports' && 'Receive daily summary reports'}
                  </p>
                </div>
                <button
                  onClick={() => setNotifications(prev => ({ ...prev, [key]: !value }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    value ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      value ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Shield className="text-green-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">Security & Access</h2>
          </div>

          <div className="space-y-4">
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Admin Access Control</h3>
              <p className="text-sm text-gray-600 mb-3">Manage administrative access and permissions</p>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Manage Users
              </button>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Data Backup</h3>
              <p className="text-sm text-gray-600 mb-3">Configure automatic backups and data retention</p>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                Configure Backup
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Globe className="text-purple-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">System Configuration</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Regional Settings</h3>
              <p className="text-sm text-gray-600 mb-3">Configure language, timezone, and location settings</p>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>India/Kolkata (UTC+5:30)</option>
              </select>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Email Templates</h3>
              <p className="text-sm text-gray-600 mb-3">Customize notification email templates</p>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                Edit Templates
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}