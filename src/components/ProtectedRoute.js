// frontend/src/components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

function parseJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (err) {
    return null;
  }
}

export default function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem('authToken');
  if (!token) return <Navigate to="/login" replace />;

  const payload = parseJwt(token);
  if (!payload) {
    // token invalid
    localStorage.removeItem('authToken');
    return <Navigate to="/login" replace />;
  }

  if (role) {
    // your token payload should have a role claim (e.g. { role: 'admin' })
    if (payload.role !== role) {
      // not authorized for this role
      return <Navigate to="/dashboard" replace />;
    }
  }
  return children;
}

