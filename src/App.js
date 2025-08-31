import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from "./pages/Profile";
import MainLayout from './components/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';

import JavaScriptES6 from './pages/Microlearning/JavaScriptES6';
import PerformanceOptimization from './pages/Microlearning/PerformanceOptimization';
import ReactBasics from './pages/Microlearning/ReactBasics';
import UIUXPrinciples from './pages/Microlearning/UIUXPrinciples';
import AdminDashboard from './pages/Admin/AdminDashboard';
import ManageUsers from './pages/Admin/ManageUsers';
import LandingPage from "./pages/LandingPage";

export default function App() {
  return (
    <Router>
      <Routes>
	<Route path="/" element={<LandingPage />} />   {/* Landing Page */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Dashboard />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Profile />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/microlearning/js"
          element={
            <ProtectedRoute>
              <MainLayout>
                <JavaScriptES6 />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/microlearning/performance"
          element={
            <ProtectedRoute>
              <MainLayout>
                <PerformanceOptimization />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/microlearning/react"
          element={
            <ProtectedRoute>
              <MainLayout>
                <ReactBasics />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/microlearning/uiux"
          element={
            <ProtectedRoute>
              <MainLayout>
                <UIUXPrinciples />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        {/* Add more protected routes here */}
	{/* Admin-only routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <MainLayout>
                <AdminDashboard />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute role="admin">
              <MainLayout>
                <ManageUsers />
              </MainLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
