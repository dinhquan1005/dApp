// scripts/deploy.js
const { ethers } = require("hardhat");

// --- CẤU HÌNH GAS (10 Gwei) ---
// Đặt gasPrice đủ thấp để vượt qua kiểm tra "queued cost"
const gasOptions = {
  gasLimit: 5000000, // 5 triệu gas (vẫn đủ)
  gasPrice: ethers.parseUnits("1", "gwei"), 
};

async function main() {
  console.log("Đang lấy thông tin deployer...");
  const [deployer] = await ethers.getSigners();

  console.log(`Triển khai với tài khoản: ${deployer.address}`);
  const balance = await deployer.provider.getBalance(deployer.address);
  console.log(`Số dư: ${ethers.formatEther(balance)} ETH`);

  try {
    // --- DEPLOY FARM ---
    console.log("\n1. Đang chuẩn bị deploy Farm.sol...");
    const Farm = await ethers.getContractFactory("Farm");
    
    console.log("Đang gửi giao dịch deploy Farm...");
    
    const farm = await Farm.deploy(gasOptions); 
    
    console.log(` -> Giao dịch Farm Tx Hash: ${farm.deploymentTransaction().hash}`);
    console.log(" -> Đang chờ xác nhận (waitForDeployment)...");
    
    await farm.waitForDeployment();
    const farmAddress = farm.target;
    console.log(`✅ Farm đã được deploy tại địa chỉ: ${farmAddress}`);

    // --- DEPLOY BATCH ---
    console.log("\n2. Đang chuẩn bị deploy Batch.sol...");
    const Batch = await ethers.getContractFactory("Batch");
    
    console.log("Đang gửi giao dịch deploy Batch...");

    // (Nếu Batch.sol cần địa chỉ Farm: Batch.deploy(farmAddress, gasOptions))
    const batch = await Batch.deploy(gasOptions); 
    
    console.log(` -> Giao dịch Batch Tx Hash: ${batch.deploymentTransaction().hash}`);
    console.log(" -> Đang chờ xác nhận (waitForDeployment)...");

    await batch.waitForDeployment();
    const batchAddress = batch.target;
    console.log(`✅ Batch đã được deploy tại địa chỉ: ${batchAddress}`);

    // --- HOÀN TẤT ---
    console.log("\n--- Hoàn tất ---");
    console.log(`FARM_CONTRACT_ADDRESS="${farmAddress}"`);
    console.log(`BATCH_CONTRACT_ADDRESS="${batchAddress}"`);

  } catch (error) {
    console.error("\n❌ ĐÃ XẢY RA LỖI KHI DEPLOY:");
    console.error(error.message); 
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});