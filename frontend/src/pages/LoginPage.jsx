// src/pages/LoginPage.jsx
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBlockchain } from '../contexts/BlockchainContext';

export const LoginPage = () => {
  const { login, loading, isAuthenticated } = useBlockchain();
  const navigate = useNavigate();

  // Tác dụng: Nếu đã đăng nhập, tự động đá về trang chủ
  useEffect(() => {
    if (isAuthenticated) {
      console.log("Đã đăng nhập, chuyển hướng về /");
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  // Các hàm placeholder
  const handleGoogleLogin = () => alert("Tính năng đăng nhập bằng Google sẽ được thêm sau.");
  const handleFacebookLogin = () => alert("Tính năng đăng nhập bằng Facebook sẽ được thêm sau.");
  const handleForgotPassword = () => alert("Tính năng quên mật khẩu sẽ được thêm sau.");
  const handleRegister = () => alert("Tính năng đăng ký sẽ được thêm sau.");

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Đăng nhập</h2>

        {/* Đăng nhập bằng MetaMask */}
        <div className="mb-6">
          <button
            onClick={login}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {loading ? (
              <span>Đang kết nối...</span>
            ) : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0L1 7l2 12 10 3 10-3 2-12L12 0zm0 2.24l9.23 5.27-1.6 9.1L12 18.74 4.37 16.61 2.77 7.51 12 2.24z"/>
                </svg>
                Đăng nhập bằng Ví MetaMask
              </>
            )}
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-4 text-gray-500 text-sm">hoặc</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Đăng nhập bằng mạng xã hội */}
        <div className="space-y-3 mb-6">
          <button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-50"
          >
            {/* SVG Google (bạn có thể dán lại) */}
            Tiếp tục với Google
          </button>
          <button
            onClick={handleFacebookLogin}
            className="w-full flex items-center justify-center gap-2 bg-blue-700 text-white py-2 rounded-lg hover:bg-blue-800"
          >
            {/* SVG Facebook (bạn có thể dán lại) */}
            Tiếp tục với Facebook
          </button>
        </div>
        
        {/* Quên mật khẩu & Đăng ký (placeholder) */}
        <div className="text-center text-sm text-gray-600 space-y-2">
          <p>
            <button
              onClick={handleForgotPassword}
              className="text-blue-600 hover:underline"
            >
              Quên mật khẩu?
            </button>
          </p>
          <p>
            Chưa có tài khoản?{' '}
            <button
              onClick={handleRegister}
              className="text-blue-600 hover:underline font-medium"
            >
              Đăng ký ngay
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};