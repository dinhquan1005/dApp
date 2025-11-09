import React, { useEffect, useState } from 'react';
import { useBlockchain } from '../contexts/BlockchainContext';

export const FarmPage = () => {
  const { account, farmContract } = useBlockchain();
  const [farmCount, setFarmCount] = useState('...');
  const [userFarms, setUserFarms] = useState([]);
  const [gps, setGps] = useState('');
  const [product, setProduct] = useState('');
  const [loading, setLoading] = useState(false);

  // Lấy tổng số farm
  // Xoá phần gọi /api/farms/count
// Thay bằng:
useEffect(() => {
  const fetchFarmCount = async () => {
    if (!farmContract) return;
    try {
      const count = await farmContract.getFarmCount();
      setFarmCount(count.toString());
    } catch (err) {
      console.error("Lỗi khi gọi contract từ frontend:", err);
    }
  };
  fetchFarmCount();
}, [farmContract]);

  // Lấy farm của người dùng
  useEffect(() => {
    if (account) {
      const fetchUserFarms = async () => {
        try {
          const res = await fetch(`http://localhost:5080/api/farms/owner/${account}`);
          const data = await res.json();
          setUserFarms(data.farms || []);
        } catch (err) {
          console.error('Lỗi khi lấy farm của bạn:', err);
        }
      };
      fetchUserFarms();
    }
  }, [account]);

  // Đăng ký farm
  const handleRegister = async () => {
    if (!farmContract || !gps || !product) return; // ✅ SỬA: farmContract

    setLoading(true);
    try {
      const tx = await farmContract.registerFarm(gps, product); // ✅ SỬA: farmContract
      await tx.wait();
      alert('✅ Đăng ký trang trại thành công!');
      setGps('');
      setProduct('');
      const res = await fetch(`http://localhost:5080/api/farms/owner/${account}`);
      const data = await res.json();
      setUserFarms(data.farms || []);
    } catch (err) {
      console.error('Lỗi khi đăng ký:', err);
      alert('❌ Đăng ký thất bại: ' + (err.reason || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Quản lý Trang Trại</h1>

      <div className="bg-white p-4 rounded shadow mb-6">
        <p>Tổng số trang trại đã đăng ký: <strong>{farmCount}</strong></p>
      </div>

      {account ? (
        <>
          <h2 className="text-xl font-semibold mb-4">Trang trại của bạn</h2>
          {userFarms.length === 0 ? (
            <p className="mb-6">Bạn chưa đăng ký trang trại nào.</p>
          ) : (
            <div className="space-y-4 mb-6">
              {userFarms.map(farm => (
                <div key={farm.id} className="border p-4 rounded bg-gray-50">
                  <p><strong>ID:</strong> {farm.id}</p>
                  <p><strong>GPS:</strong> {farm.gpsCoordinates}</p>
                  <p><strong>Sản phẩm:</strong> {farm.productType}</p>
                  <p><strong>Ngày tạo:</strong> {new Date(Number(farm.createdAt) * 1000).toLocaleString()}</p>
                </div>
              ))}
            </div>
          )}

          <div className="p-4 border rounded bg-white">
            <h3 className="font-medium mb-2">Đăng ký trang trại mới</h3>
            <input
              value={gps}
              onChange={(e) => setGps(e.target.value)}
              placeholder="Tọa độ GPS (vd: 10.762622,106.660172)"
              className="border p-2 w-full mb-2"
            />
            <input
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              placeholder="Loại sản phẩm (vd: Lúa, Cà phê)"
              className="border p-2 w-full mb-2"
            />
            <button
              onClick={handleRegister}
              disabled={loading || !gps || !product}
              className={`px-4 py-2 rounded text-white ${
                loading ? 'bg-gray-500' : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              {loading ? 'Đang xử lý...' : 'Đăng ký Trang Trại'}
            </button>
          </div>
        </>
      ) : (
        <p className="text-red-500">Vui lòng kết nối ví MetaMask để sử dụng tính năng này.</p>
      )}
    </div>
  );
};