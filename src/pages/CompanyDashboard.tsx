import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Dashboard from './Dashboard';
import Issues from './Issues';
import Analytics from './Analytics';
import Departments from './Departments';
import Settings from './Settings';
import Export from './Export';

export default function CompanyDashboard() {
  const location = useLocation();
  
  // Remove the /company-dashboard prefix from the path for routing
  const currentPath = location.pathname.replace('/company-dashboard', '') || '/';

  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/issues" element={<Issues />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/departments" element={<Departments />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/export" element={<Export />} />
    </Routes>
  );
}