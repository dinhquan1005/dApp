import React from 'react';
import { useState, useEffect } from 'react';
import { useBlockchain } from '../contexts/BlockchainContext';

// Dữ liệu mẫu, sau này sẽ thay bằng dữ liệu từ BatchContract
const mockProducts = [
    { id:1, name: "Ngô vàng", type: "Ngô", farm: "Nông trại An Khang", price: "25000" },
    { id:2, name: "Rau muống", type: "Rau", farm: "Nông trại Xanh", price: "15000" },
];

export const MarketplacePage = () => {
  const { batchContract } = useBlockchain();
  const [products, setProducts] = useState(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);
  const [filters, setFilters] = useState({ name: '', type: '', farm: '', price: '' });

  // TODO: Tải dữ liệu từ batchContract tương tự như FarmPage

  useEffect(() => {
    let tempProducts = [...products];
    if (filters.name) tempProducts = tempProducts.filter(p => p.name.toLowerCase().includes(filters.name.toLowerCase()));
    if (filters.type) tempProducts = tempProducts.filter(p => p.type.toLowerCase().includes(filters.type.toLowerCase()));
    if (filters.farm) tempProducts = tempProducts.filter(p => p.farm.toLowerCase().includes(filters.farm.toLowerCase()));
    // Lọc giá sẽ phức tạp hơn, tạm để sau
    setFilteredProducts(tempProducts);
  }, [filters, products]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-7xl mx-auto p-8">
      <h1 className="text-3xl font-bold text-green-800 mb-6">Marketplace P2P</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 bg-white p-4 rounded-lg shadow">
        <input name="name" onChange={handleFilterChange} placeholder="Tên sản phẩm" className="p-2 border rounded"/>
        <input name="type" onChange={handleFilterChange} placeholder="Loại sản phẩm" className="p-2 border rounded"/>
        <input name="farm" onChange={handleFilterChange} placeholder="Trang trại" className="p-2 border rounded"/>
        <input name="price" onChange={handleFilterChange} placeholder="Khoảng giá" className="p-2 border rounded"/>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map(p => (
            <div key={p.id} className="bg-white p-5 rounded-lg shadow">
                <h3 className="font-bold text-lg">{p.name}</h3>
                <p>Loại: {p.type}</p>
                <p>Trang trại: {p.farm}</p>
                <p>Giá: {Number(p.price).toLocaleString('vi-VN')}đ</p>
                <button className="mt-4 w-full bg-green-600 text-white py-2 rounded">Thêm vào giỏ</button>
            </div>
        ))}
      </div>
    </div>
  );
};