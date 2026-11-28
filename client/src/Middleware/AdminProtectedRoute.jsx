import React from 'react';
import { Navigate } from 'react-router-dom';
import { isTokenValid } from '../utils/authUtils';

const AdminProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('adminToken');
  if (!isTokenValid(token)) {
    localStorage.removeItem('adminToken');
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

export default AdminProtectedRoute;
