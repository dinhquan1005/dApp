import React from 'react';

const notifications = [
    { id: 1, text: "Đơn hàng #1023 đã được xác nhận", time: "30 phút trước" },
    { id: 2, text: "Trang trại của bạn vừa được thêm vào Marketplace", time: "2 giờ trước" },
];

export const ThongBaoPage = () => (
    <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-3xl font-bold text-green-800 mb-6">Thông báo</h1>
        <ul className="bg-white p-6 rounded-lg shadow-md space-y-4">
            {notifications.map(n => (
                <li key={n.id} className="flex items-start space-x-4 p-2 border-b">
                    <div className="text-2xl">🔔</div>
                    <div>
                        <p>{n.text}</p>
                        <p className="text-sm text-gray-500">{n.time}</p>
                    </div>
                </li>
            ))}
        </ul>
    </div>
);