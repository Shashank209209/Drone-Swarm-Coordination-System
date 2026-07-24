import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function MainLayout() {
  // Simple check to see if user "logged in". For demo, if not logged in, we redirect to login.
  // Using localStorage to mock this quickly.
  const isAuth = localStorage.getItem('swarmops_auth') === 'true';

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen w-full bg-swarm-bg overflow-hidden text-sm">
      <Sidebar />
      <div className="flex flex-col flex-1 h-full w-full relative">
        <Header />
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
