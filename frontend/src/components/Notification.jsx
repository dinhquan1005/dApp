import React from 'react';
import { useBlockchain } from '../contexts/BlockchainContext';

export const Notification = () => {
  const { notification } = useBlockchain();
  if (!notification.show) return null;

  const baseClasses = "fixed bottom-5 left-1/2 -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg text-white font-semibold";
  const typeClasses = notification.type === 'success' ? 'bg-green-500' : 'bg-red-500';

  return <div className={`${baseClasses} ${typeClasses}`}>{notification.message}</div>;
};