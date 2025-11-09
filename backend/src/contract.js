// backend/src/contract.js
const { ethers } = require('ethers');
require('dotenv').config();

// Đọc ABI từ file JSON
const farmAbi = require('./FarmABI.json'); 
const batchAbi = require('./BatchABI.json');

// Lấy địa chỉ từ .env
const farmAddress = process.env.FARM_CONTRACT_ADDRESS;
const batchAddress = process.env.BATCH_CONTRACT_ADDRESS;
const rpcUrl = process.env.RPC_URL;

if (!farmAddress || !batchAddress || !rpcUrl) {
  throw new Error("Vui lòng kiểm tra file .env (Thiếu RPC_URL, FARM_CONTRACT_ADDRESS, hoặc BATCH_CONTRACT_ADDRESS)");
}

// Khởi tạo provider
const provider = new ethers.JsonRpcProvider(rpcUrl);

// Khởi tạo cả hai contract
const farmContract = new ethers.Contract(farmAddress, farmAbi, provider);
const batchContract = new ethers.Contract(batchAddress, batchAbi, provider);

console.log("Đã khởi tạo provider và kết nối đến 2 contract.");

// Xuất ra cả hai contract
module.exports = { farmContract, batchContract, provider };