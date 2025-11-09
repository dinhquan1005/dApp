// src/contexts/BlockchainContext.jsx
import { ethers } from 'ethers';
import React, { createContext, useContext, useEffect, useState } from 'react';

// --- BƯỚC 1: IMPORT ABI CỦA BẠN ---
// (Đảm bảo các file này tồn tại trong `src/assets/`)
import BatchABI from '../assets/BatchABI.json';
import FarmABI from '../assets/FarmABI.json';

// --- BƯỚC 2: DÁN ĐỊA CHỈ CONTRACT ĐÃ DEPLOY ---
// (Đây là địa chỉ bạn lấy sau khi deploy Smart Contract)
const FARM_CONTRACT_ADDRESS = "0x...YOUR_FARM_CONTRACT_ADDRESS";   // 👈 !!! THAY THẾ ĐỊA CHỈ NÀY
const BATCH_CONTRACT_ADDRESS = "0x...YOUR_BATCH_CONTRACT_ADDRESS"; // 👈 !!! THAY THẾ ĐỊA CHỈ NÀY

// --- BƯỚC 3: KHỞI TẠO CONTEXT ---
export const BlockchainContext = createContext();

// --- BƯỚC 4: TẠO PROVIDER ---
export const BlockchainProvider = ({ children }) => {
  // --- State cho thông tin ví ---
  const [signer, setSigner] = useState(null);
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(false);
  
  // --- State cho trạng thái đăng nhập ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false); // Chống lỗi "flicker"

  // --- State cho các Contract ---
  const [farmContract, setFarmContract] = useState(null);
  const [batchContract, setBatchContract] = useState(null);
  
  // --- State cho hệ thống thông báo ---
  const [notification, setNotification] = useState({ message: '', type: '', show: false });

  // Hàm tiện ích: Hiển thị thông báo
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type, show: true });
    setTimeout(() => setNotification(prev => ({ ...prev, show: false })), 4000);
  };

  // Hàm tiện ích: Thiết lập kết nối (dùng ở cả login và auto-connect)
  const setupConnection = async (userAccount, provider) => {
    const web3Signer = await provider.getSigner();
    setSigner(web3Signer);
    setAccount(userAccount);
    setIsAuthenticated(true);
    
    // Khởi tạo cả hai contract với signer (để có thể gửi giao dịch)
    const farm = new ethers.Contract(FARM_CONTRACT_ADDRESS, FarmABI, web3Signer);
    const batch = new ethers.Contract(BATCH_CONTRACT_ADDRESS, BatchABI, web3Signer);
    
    setFarmContract(farm);
    setBatchContract(batch);
  };

  // --- HÀM 1: ĐĂNG NHẬP (Khi người dùng nhấp nút) ---
  const login = async () => {
    console.log("Bắt đầu hàm login...");
    setLoading(true);
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    // TRƯỜNG HỢP 1: DESKTOP (Có window.ethereum)
    if (window.ethereum) {
      console.log("Tìm thấy window.ethereum, tiến hành kết nối...");
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.send("eth_requestAccounts", []); // Yêu cầu pop-up

        await setupConnection(accounts[0], provider);
        
        // Xóa cờ "đã đăng xuất" khi login thành công
        localStorage.removeItem('hasLoggedOut'); 
        
        showNotification("Đăng nhập thành công!");

      } catch (error) {
        console.error("Lỗi khi đăng nhập:", error);
        if (error.code === 4001) { // Lỗi người dùng từ chối
          showNotification("Bạn đã từ chối kết nối.", "error");
        } else {
          showNotification("Đăng nhập thất bại.", "error");
        }
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    }
    // TRƯỜNG HỢP 2: MOBILE (Dùng Deep Link)
    else if (isMobile) {
      console.log("Đang ở trên mobile, thử mở MetaMask app...");
      showNotification("Đang chuyển hướng đến MetaMask...", "info");
      const currentUrl = window.location.href.split('?')[0].split('#')[0];
      const deepLink = `https://metamask.app.link/dapp/${currentUrl}`;
      window.location.href = deepLink; // Chuyển hướng
      setLoading(false);
    }
    // TRƯỜNG HỢP 3: KHÔNG CÓ GÌ CẢ
    else {
      console.error("MetaMask chưa được cài đặt!");
      showNotification("Vui lòng cài đặt MetaMask!", "error");
      setLoading(false);
    }
  };

  // --- HÀM 2: ĐĂNG XUẤT ---
  const logout = () => {
    setSigner(null);
    setAccount(null);
    setIsAuthenticated(false);
    setFarmContract(null);  // Xóa contract
    setBatchContract(null); // Xóa contract
    
    // Đặt cờ "đã đăng xuất" để chặn auto-connect
    localStorage.setItem('hasLoggedOut', 'true');
    
    showNotification("Đã đăng xuất.", "info");
  };

  // --- HÀM 3: TỰ ĐỘNG KẾT NỐI KHI TẢI LẠI TRANG ---
  const checkIfWalletIsConnected = async () => {
    if (!window.ethereum) {
      console.log("Không có MetaMask, đánh dấu đã khởi tạo.");
      setIsInitialized(true); // Vẫn phải set initialized
      return; 
    }

    console.log("Kiểm tra kết nối đã tồn tại...");
    try {
      // Kiểm tra xem người dùng có tự đăng xuất không
      const hasLoggedOut = localStorage.getItem('hasLoggedOut');
      if (hasLoggedOut) {
        setIsAuthenticated(false);
        return; // Dừng lại, không kết nối
      }

      // Yêu cầu tài khoản (im lặng, không pop-up)
      const accounts = await window.ethereum.request({ method: 'eth_accounts' });

      if (accounts.length > 0) {
        console.log("Tìm thấy tài khoản đã kết nối:", accounts[0]);
        const provider = new ethers.BrowserProvider(window.ethereum);
        await setupConnection(accounts[0], provider);
      } else {
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error("Lỗi khi kiểm tra kết nối:", error);
      setIsAuthenticated(false);
    } finally {
      // Luôn đánh dấu là đã khởi tạo xong, bất kể thành công hay thất bại
      setIsInitialized(true);
    }
  };

  // --- HOOK 1: BỘ LẮNG NGHE SỰ KIỆN TỪ METAMASK (Chạy 1 lần) ---
  useEffect(() => {
    if (!window.ethereum) return;
    
    // Khi người dùng đổi tài khoản
    const handleAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        // Người dùng ngắt kết nối
        logout();
      } else {
        // Người dùng đổi tài khoản
        localStorage.removeItem('hasLoggedOut'); // Xóa cờ
        const provider = new ethers.BrowserProvider(window.ethereum);
        setupConnection(accounts[0], provider);
      }
    };

    // Khi người dùng đổi mạng (Chain)
    const handleChainChanged = (chainId) => {
      console.log("Chain đã thay đổi:", chainId);
      window.location.reload(); // Tải lại trang là cách đơn giản nhất
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    // Dọn dẹp
    return () => {
      window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum.removeListener('chainChanged', handleChainChanged);
    };
  }, []);

  // --- HOOK 2: TỰ ĐỘNG KẾT NỐI KHI TẢI TRANG (Chạy 1 lần) ---
  useEffect(() => {
    checkIfWalletIsConnected();
  }, []); // Mảng phụ thuộc rỗng

  // --- BƯỚC 5: CUNG CẤP CÁC GIÁ TRỊ CHO TOÀN APP ---
  const value = {
    login,
    logout,
    account,
    signer,
    loading,
    isAuthenticated,
    isInitialized, // Cung cấp cho Router (ProtectedRoute)
    showNotification,
    notification,
    farmContract,  // Cung cấp cho FarmPage
    batchContract // Cung cấp cho MarketplacePage (sau này)
  };

  return <BlockchainContext.Provider value={value}>{children}</BlockchainContext.Provider>;
};

// --- BƯỚC 6: TẠO HOOK TÙY CHỈNH ---
export const useBlockchain = () => useContext(BlockchainContext);