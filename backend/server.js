// backend/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5080;

app.use(cors());
app.use(express.json());

// Route test
app.get('/', (req, res) => {
  res.json({ message: 'Backend dApp đang chạy! ✅' });
});

// 👇 API 1: Lấy tổng số farm
// server.js - Sửa route /api/farms/count
app.get('/api/farms/count', async (req, res) => {
  try {
    console.log("🔍 Gọi getFarmCount...");
    const { contract } = require('./src/contract');
    const count = await contract.getFarmCount();
    console.log("✅ Thành công:", count.toString());
    res.json({ count: count.toString() });
  } catch (err) {
    console.error("❌ LỖI CHI TIẾT:", err); // 👈 DÒNG NÀY RẤT QUAN TRỌNG
    res.status(500).json({ error: "Lỗi khi gọi blockchain", details: err.message });
  }
});

// 👇 API 2: Lấy thông tin 1 farm theo ID
app.get('/api/farms/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const farmId = parseInt(id);
    const { contract } = require('./src/contract');
    const farm = await contract.getFarm(farmId);
    res.json({
      id: farmId,
      owner: farm.owner,
      gpsCoordinates: farm.gpsCoordinates,
      productType: farm.productType,
      createdAt: farm.createdAt.toString()
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 👇 API 3: Lấy danh sách farm của 1 địa chỉ
app.get('/api/farms/owner/:address', async (req, res) => {
  try {
    const { address } = req.params;
    const { contract } = require('./src/contract');
    const farmIds = await contract.getFarmsByOwner(address);
    const farms = [];
    for (const id of farmIds) {
      const farm = await contract.getFarm(id);
      farms.push({
        id: id.toString(),
        owner: farm.owner,
        gpsCoordinates: farm.gpsCoordinates,
        productType: farm.productType,
        createdAt: farm.createdAt.toString()
      });
    }
    res.json({ farms });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server chạy trên http://localhost:${PORT}`);
});