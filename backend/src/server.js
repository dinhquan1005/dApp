// backend/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import các contract đã khởi tạo từ file contract.js
const { farmContract } = require('./src/contract'); // Sửa đường dẫn nếu cần

const app = express();
app.use(cors()); // Cho phép frontend gọi
app.use(express.json());

const PORT = process.env.PORT || 5080;

/*
 * --- API CHO TRANG TRẠI (FARM) ---
 */

// ✅ API MÀ FarmPage.jsx ĐANG GỌI
// Lấy tất cả farm của một chủ sở hữu
app.get('/api/farms/owner/:address', async (req, res) => {
  try {
    const { address } = req.params;
    console.log(`Đang lấy farm cho chủ sở hữu: ${address}`);

    // 1. Gọi hàm getFarmsByOwner từ contract (trả về mảng các ID)
    const farmIds = await farmContract.getFarmsByOwner(address);

    // 2. Với mỗi ID, gọi getFarm để lấy thông tin chi tiết
    const farmPromises = farmIds.map(id => farmContract.getFarm(id));
    const farmsData = await Promise.all(farmPromises);

    // 3. Định dạng lại dữ liệu cho dễ dùng ở frontend
    const formattedFarms = farmsData.map((farm, index) => {
      return {
        id: farmIds[index].toString(), // Thêm ID vào
        owner: farm.owner,
        gpsCoordinates: farm.gpsCoordinates,
        productType: farm.productType,
        createdAt: farm.createdAt.toString()
      };
    });

    res.status(200).json({ farms: formattedFarms });

  } catch (error) {
    console.error("Lỗi khi lấy farm theo chủ sở hữu:", error.message);
    res.status(500).json({ error: error.message });
  }
});

// (Tùy chọn) Lấy 1 farm theo ID
app.get('/api/farms/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const farm = await farmContract.getFarm(id);
    
    // Format lại
    const formattedFarm = {
        id: id,
        owner: farm.owner,
        gpsCoordinates: farm.gpsCoordinates,
        productType: farm.productType,
        createdAt: farm.createdAt.toString()
    };
    res.status(200).json(formattedFarm);
    
  } catch (error) {
    console.error("Lỗi khi lấy farm theo ID:", error.message);
    res.status(500).json({ error: error.message });
  }
});

/*
 * --- API CHO LÔ HÀNG (BATCH) ---
 * (Bạn sẽ cần những API này sau)
 */
// ... (Chúng ta sẽ thêm API cho Batch ở đây khi cần) ...


// --- KHỞI ĐỘNG SERVER ---
app.listen(PORT, () => {
  console.log(`✅ Backend API server đang chạy tại http://localhost:${PORT}`);
});