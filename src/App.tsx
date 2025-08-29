import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import Dashboard from './pages/Dashboard';
import Issues from './pages/Issues';
import Analytics from './pages/Analytics';
import Departments from './pages/Departments';
import Settings from './pages/Settings';
import Export from './pages/Export';
import UserDashboard from './pages/UserDashboard';
import CompanyDashboard from './pages/CompanyDashboard';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/user-dashboard" element={
            <ProtectedRoute userType="user">
              <UserDashboard />
            </ProtectedRoute>
          } />
          <Route path="/company-dashboard" element={
            <ProtectedRoute userType="company">
              <Layout>
                <CompanyDashboard />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/company-dashboard/issues" element={
            <ProtectedRoute userType="company">
              <Layout>
                <Issues />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/company-dashboard/analytics" element={
            <ProtectedRoute userType="company">
              <Layout>
                <Analytics />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/company-dashboard/departments" element={
            <ProtectedRoute userType="company">
              <Layout>
                <Departments />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/company-dashboard/settings" element={
            <ProtectedRoute userType="company">
              <Layout>
                <Settings />
              </Layout>
            </ProtectedRoute>
          } />
          <Route path="/company-dashboard/export" element={
            <ProtectedRoute userType="company">
              <Layout>
                <Export />
              </Layout>
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}