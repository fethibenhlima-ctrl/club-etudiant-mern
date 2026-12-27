import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function RootLayout() {
  return (
    <div className="layout">
      <Navbar />
      <main className="container main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
