import React from 'react';
import { Navigate } from 'react-router-dom';
import { isTokenValid } from '../utils/authUtils';

const SellerProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('sellerToken');
  if (!isTokenValid(token)) {
    localStorage.removeItem('sellerToken');
    return <Navigate to="/seller/login" replace />;
  }
  return children;
};

export default SellerProtectedRoute;
