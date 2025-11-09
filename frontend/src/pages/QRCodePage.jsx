import React from 'react';
import { useBlockchain } from "../contexts/BlockchainContext";

export const QrCodePage = () => {
    const { showNotification } = useBlockchain();

    const handleScan = () => {
        showNotification("Chức năng Scan QR đang được phát triển!", "info");
    }

    return (
        <div className="max-w-md mx-auto p-8 text-center">
            <h1 className="text-3xl font-bold text-green-800 mb-6">Quét mã QR</h1>
            <div onClick={handleScan} className="w-64 h-64 mx-auto border-4 border-dashed border-green-500 rounded-lg flex items-center justify-center cursor-pointer">
                <p className="text-gray-500">Nhấn để Scan</p>
            </div>
            <button className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-green-700">
                QR của bạn
            </button>
        </div>
    );
}