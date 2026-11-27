import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Clapperboard,
  Ticket,
  FileText,
  Users,
  BookOpen,
  User,
  LogOut,
  Bell,
  Search,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ErrorBoundary from '../components/common/ErrorBoundary';

const SupportLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const role = user?.role || 'support_agent';
  const isAgent = role === 'support_agent';
  const isLead = role === 'support_lead' || role === 'super_admin' || role === 'admin';

  // Format first name for the header greeting
  const fullName = user?.fullName || user?.full_name || 'Priya Sharma';
  const firstName = fullName.split(' ')[0] || 'Priya';
  const avatarUrl =
    user?.avatar ||
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80';

  const handleLogout = async () => {
    await logout();
    navigate('/support/login');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/support/dashboard?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FFF8FA] text-slate-900 font-sans antialiased selection:bg-[#FFE3EC] selection:text-[#E91E63]">
      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#F7E7EC] flex flex-col justify-between transition-transform duration-300 ease-in-out md:translate-x-0 md:static shrink-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6">
          {/* Logo / Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#E91E63] to-[#FF4B82] flex items-center justify-center text-white shadow-md shadow-pink-500/20">
                <Clapperboard className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-extrabold text-slate-900 tracking-tight text-lg leading-tight">
                  StageLink
                </h2>
                <p className="text-xs text-slate-400 font-medium">Support Team</p>
              </div>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Agent Profile Widget */}
          <div className="flex items-center gap-3 p-2 mb-6">
            <img
              src={avatarUrl}
              alt={fullName}
              className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm ring-2 ring-pink-100"
            />
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-slate-900 text-sm truncate leading-tight">
                {fullName}
              </h3>
              <p className="text-xs text-slate-400 truncate mt-0.5">
                {isLead ? 'Support Lead' : 'Support Agent'}
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] font-semibold text-emerald-600">Online</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {/* 1. My Tickets */}
            <NavLink
              to="/support/dashboard"
              end
              className={({ isActive }) =>
                `flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#E91E63] text-white shadow-lg shadow-pink-500/25'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-[#FFF0F4]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-3">
                    <Ticket className="w-4 h-4" />
                    <span>My Tickets</span>
                  </div>
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      isActive ? 'bg-white text-[#E91E63]' : 'bg-pink-100 text-[#E91E63]'
                    }`}
                  >
                    8
                  </span>
                </>
              )}
            </NavLink>

            {/* 2. All Tickets (Authorized for Manager / Lead / Admin) */}
            {isLead && (
              <NavLink
                to="/support/all-tickets"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#E91E63] text-white shadow-lg shadow-pink-500/25'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-[#FFF0F4]'
                  }`
                }
              >
                <FileText className="w-4 h-4" />
                <span>All Tickets</span>
              </NavLink>
            )}

            {/* 3. Customers */}
            <NavLink
              to="/support/customers"
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#E91E63] text-white shadow-lg shadow-pink-500/25'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-[#FFF0F4]'
                }`
              }
            >
              <Users className="w-4 h-4" />
              <span>Customers</span>
            </NavLink>

            {/* 4. Help Articles */}
            <NavLink
              to="/support/knowledge-base"
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#E91E63] text-white shadow-lg shadow-pink-500/25'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-[#FFF0F4]'
                }`
              }
            >
              <BookOpen className="w-4 h-4" />
              <span>Help Articles</span>
            </NavLink>
          </nav>
        </div>

        {/* Bottom Sidebar Menu & Soft Pink Decorative Wave */}
        <div className="p-6 relative overflow-hidden">
          {/* Subtle Pink Curved Background Wave in Bottom Corner matching design reference */}
          <div className="absolute -bottom-8 -left-8 w-44 h-36 bg-gradient-to-tr from-[#FFDDE8] via-[#FFEBF2] to-transparent rounded-tr-[90px] pointer-events-none opacity-90" />

          <div className="relative z-10 space-y-1.5 pt-4 border-t border-[#F7E7EC]">
            {/* 5. Profile */}
            <button
              onClick={() => navigate('/support/profile')}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-[#FFF0F4] transition"
            >
              <User className="w-4 h-4 text-slate-500" />
              <span>Profile</span>
            </button>

            {/* 6. Logout */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm font-semibold text-slate-600 hover:text-red-600 hover:bg-red-50/80 transition"
            >
              <LogOut className="w-4 h-4 text-slate-500" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-20 bg-white/70 backdrop-blur-md border-b border-[#F7E7EC] px-6 sm:px-8 flex items-center justify-between gap-6 sticky top-0 z-30">
          {/* Left: Greeting */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                <span>Hello, {firstName}</span>
                <span className="text-xl sm:text-2xl">👋</span>
              </h1>
              <p className="text-xs text-slate-400 font-medium">Here are your support tickets</p>
            </div>
          </div>

          {/* Center: Search Tickets Input */}
          <form onSubmit={handleSearchSubmit} className="hidden sm:block flex-1 max-w-md">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search tickets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50/80 border border-slate-200/80 rounded-2xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-[#E91E63] transition"
              />
            </div>
          </form>

          {/* Right: Notification Bell & Profile Dropdown */}
          <div className="flex items-center gap-4">
            {/* Notification Bell */}
            <button
              type="button"
              className="relative p-2.5 rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition border border-slate-200/60"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#E91E63] ring-2 ring-white" />
            </button>

            {/* StageLink Profile Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-2xl bg-white border border-[#F7E7EC] hover:border-pink-300 shadow-sm transition"
              >
                <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#E91E63] to-[#FF4B82] flex items-center justify-center text-white shadow-sm">
                  <Clapperboard className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-800">StageLink</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 rounded-2xl shadow-xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-900">{fullName}</p>
                    <p className="text-[11px] text-slate-400">{user?.email || 'agent@stagelink.com'}</p>
                  </div>
                  <button
                    onClick={() => {
                      setProfileDropdownOpen(false);
                      navigate('/support/profile');
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-[#FFF0F4] hover:text-[#E91E63] transition"
                  >
                    View Agent Profile
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-red-600 hover:bg-red-50 transition"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dashboard Workspace */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-[1550px] mx-auto w-full">
          <ErrorBoundary>
            <Outlet />
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
};

export default SupportLayout;
