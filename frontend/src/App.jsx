// frontend/src/App.jsx
import React from 'react';
import {
  Navigate,
  Outlet,
  Route,
  BrowserRouter as Router,
  Routes
} from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Notification } from './components/Notification';
import { BlockchainProvider, useBlockchain } from './contexts/BlockchainContext';
import {
  FarmPage,
  HomePage,
  LoginPage,
  MarketplacePage,
  ProfilePage,
  QrCodePage,
  ThongBaoPage
} from './pages';

// --- (TÙY CHỌN) Component hiển thị khi chờ kiểm tra login ---
const LoadingScreen = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="text-2xl font-bold text-gray-700">Đang tải...</div>
    {/* Bạn có thể thêm spinner (hình xoay) ở đây */}
  </div>
);

// --- CÁC COMPONENT "CỔNG GÁC" (ĐÃ CẬP NHẬT) ---

/**
 * Cổng 1: ĐƯỢC BẢO VỆ (Phải đăng nhập)
 */
const ProtectedRoute = () => {
  // <-- THAY ĐỔI: Lấy thêm isInitialized
  const { isAuthenticated, isInitialized } = useBlockchain();
  
  // <-- THAY ĐỔI: Chờ cho đến khi context kiểm tra xong
  if (!isInitialized) {
    return <LoadingScreen />;
  }

  // Nếu đã kiểm tra xong VÀ CHƯA đăng nhập -> Đá về /login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  // Nếu đã kiểm tra xong VÀ ĐÃ đăng nhập -> Cho vào
  return <Outlet />; 
};

/**
 * Cổng 2: CHỈ CÔNG KHAI (Không được đăng nhập)
 */
const PublicOnlyRoute = () => {
  // <-- THAY ĐỔI: Lấy thêm isInitialized
  const { isAuthenticated, isInitialized } = useBlockchain();

  // <-- THAY ĐỔI: Chờ cho đến khi context kiểm tra xong
  if (!isInitialized) {
    return <LoadingScreen />;
  }

  // Nếu đã kiểm tra xong VÀ ĐÃ đăng nhập -> Đá về trang chủ /
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // Nếu đã kiểm tra xong VÀ CHƯA đăng nhập -> Cho vào
  return <Outlet />;
};

/**
 * Layout chung cho các trang đã đăng nhập (có Navbar)
 */
const Layout = () => (
  <div className="min-h-screen bg-gray-50">
    <Navbar />
    <main>
      <Outlet />
    </main>
  </div>
);

// --- COMPONENT APP CHÍNH ---
function App() {
  return (
    <BlockchainProvider>
      <Router>
        <Notification />
        <Routes>
          
          {/* === Tuyến đường CÔNG KHAI (cho người chưa login) === */}
          <Route element={<PublicOnlyRoute />}>
            <Route path="/login" element={<LoginPage />} />
          </Route>

          {/* === Tuyến đường BẢO VỆ (cho người đã login) === */}
          <Route element={<ProtectedRoute />}> 
            <Route element={<Layout />}> 
              <Route path="/" element={<HomePage />} />
              <Route path="/trang-trai" element={<FarmPage />} />
              <Route path="/marketplace-p2p" element={<MarketplacePage />} />
              <Route path="/thong-bao" element={<ThongBaoPage />} />
              <Route path="/qr-code" element={<QrCodePage />} />
              <Route path="/ho-so" element={<ProfilePage />} />
            </Route>
          </Route>

        </Routes>
      </Router>
    </BlockchainProvider>
  );
}

export default App;