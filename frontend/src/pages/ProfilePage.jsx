import React from 'react';
import { useBlockchain } from '../contexts/BlockchainContext';

export const ProfilePage = () => {
    const { account } = useBlockchain();

    return (
        <div className="max-w-4xl mx-auto p-8">
            <h1 className="text-3xl font-bold text-green-800 mb-6">Hồ sơ người dùng</h1>
            <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
                <div className="profile-item">
                    <b>Địa chỉ ví:</b> <span className="text-gray-700 break-all">{account}</span>
                </div>
                 {/* Sau này bạn có thể lấy thêm thông tin từ Smart Contract gắn với địa chỉ ví này */}
                <div className="profile-item"><b>Tên:</b> Chưa cập nhật</div>
                <div className="profile-item"><b>Email:</b> Chưa cập nhật</div>
            </div>
        </div>
    );
}