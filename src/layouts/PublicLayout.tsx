import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { OrderModal } from '../components/OrderModal';
import { Toaster } from 'sonner';

export const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8F2] text-[#171717] font-['DM_Sans',sans-serif]">
      <Toaster position="top-right" richColors />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <OrderModal />
    </div>
  );
};
