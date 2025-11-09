// src/components/Navbar.jsx
import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useBlockchain } from '../contexts/BlockchainContext';

// Hàm tiện ích để rút ngắn địa chỉ ví
const shortenAddress = (address) => {
  if (!address) return "";
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
};

export const Navbar = () => {
  // Lấy `account` và hàm `logout` từ context
  const { account, logout } = useBlockchain();

  // CSS cho NavLink
  const navLinkClass = ({ isActive }) =>
    isActive
      ? 'text-white bg-green-700 px-3 py-2 rounded-md text-sm font-medium'
      : 'text-gray-300 hover:bg-green-600 hover:text-white px-3 py-2 rounded-md text-sm font-medium';

  return (
    <nav className="bg-green-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo và Tiêu đề */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-white text-xl font-bold">
              DApp Nông Nghiệp
            </Link>
          </div>

          {/* Các link điều hướng */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={navLinkClass}>
                Trang chủ
              </NavLink>
              <NavLink to="/trang-trai" className={navLinkClass}>
                Trang trại
              </NavLink>
              <NavLink to="/marketplace-p2p" className={navLinkClass}>
                Marketplace
              </NavLink>
              <NavLink to="/qr-code" className={navLinkClass}>
                QR Code
              </NavLink>
            </div>
          </div>

          {/* Thông tin Ví và Nút Đăng xuất */}
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6">
              {/* Hiển thị địa chỉ ví */}
              <span className="text-gray-300 bg-green-900 px-3 py-2 rounded-md text-sm font-medium">
                {shortenAddress(account)}
              </span>

              {/* Nút Đăng xuất */}
              <button
                onClick={logout} // 👈 GỌI HÀM LOGOUT TỪ CONTEXT
                className="ml-3 text-gray-300 hover:bg-red-600 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
              >
                Đăng xuất
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};