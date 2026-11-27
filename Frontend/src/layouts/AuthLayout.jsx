import React from 'react';
import { Outlet } from 'react-router-dom';
import PublicNavbar from '../components/layout/PublicNavbar';
import PublicFooter from '../components/layout/PublicFooter';
import CinematicBackground from '../components/common/CinematicBackground';

const AuthLayout = () => {
  return (
    <div className="min-h-screen flex flex-col text-neutral-100 relative public-cinematic-scope">
      <CinematicBackground />
      <PublicNavbar />
      <main className="flex-1 py-6 sm:py-10 relative z-10">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
};

export default AuthLayout;

