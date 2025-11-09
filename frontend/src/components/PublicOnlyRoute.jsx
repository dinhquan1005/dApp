// src/components/PublicOnlyRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useBlockchain } from '../contexts/BlockchainContext';

/**
 * Component này đảm bảo chỉ người CHƯA đăng nhập mới thấy được.
 * - Nếu CHƯA xác thực (isAuthenticated === false), cho phép xem trang (ví dụ: Login, Register).
 * - Nếu ĐÃ xác thực (isAuthenticated === true), chuyển hướng họ về trang chủ '/'.
 */
const PublicOnlyRoute = () => {
  const { isAuthenticated } = useBlockchain();

  if (isAuthenticated) {
    // Người dùng đã đăng nhập, chuyển hướng họ đi
    return <Navigate to="/" replace />;
  }

  // Chưa đăng nhập, cho phép xem trang login/register
  return <Outlet />;
};

export default PublicOnlyRoute;