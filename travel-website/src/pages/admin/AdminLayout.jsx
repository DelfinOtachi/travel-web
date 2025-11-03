// src/layouts/AdminLayout.jsx
import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const AdminLayout = () => {
  return (
    <div className="min-h-screen flex bg-base text-gray-800">
      
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-white shadow-lg">
        <div className="p-6 text-xl font-bold border-b border-white/20">Admin Panel</div>
        <nav className="flex flex-col gap-4 p-6">
          <Link to="/admin/dashboard" className="hover:bg-white/10 px-3 py-2 rounded">Dashboard</Link>
          <Link to="/admin/users" className="hover:bg-white/10 px-3 py-2 rounded">Users</Link>
          <Link to="/admin/bookings" className="hover:bg-white/10 px-3 py-2 rounded">Bookings</Link>
          <Link to="/admin/hotels" className="hover:bg-white/10 px-3 py-2 rounded">Hotels</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-base p-6">
        <header className="flex justify-between items-center border-b pb-4 mb-6">
          <h1 className="text-2xl font-semibold text-primary">Admin Dashboard</h1>
          <button className="bg-accent text-white px-4 py-2 rounded hover:bg-orange-600 transition">
            Logout
          </button>
        </header>
        <Outlet />
      </main>

    </div>
  );
};

export default AdminLayout;
