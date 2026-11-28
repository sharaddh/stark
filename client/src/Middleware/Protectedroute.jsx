import React from 'react';
import { Navigate } from 'react-router-dom';
import { isTokenValid } from '../utils/authUtils';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!isTokenValid(token)) {
    localStorage.removeItem('token');
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;
