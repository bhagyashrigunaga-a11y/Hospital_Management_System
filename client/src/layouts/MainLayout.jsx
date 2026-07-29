import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
     <div className="flex h-screen">
  <Sidebar />

  <div className="ml-00 flex flex-1 flex-col overflow-hidden">
    <Navbar />

    <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
      <Outlet />
      <Footer />
    </main>
  </div>
</div>
    </div>
  );
}
