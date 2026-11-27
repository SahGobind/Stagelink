import React from 'react';
import {
  User,
  Mail,
  Shield,
  Phone,
  MapPin,
  Clock,
  Ticket,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const SupportProfilePage = () => {
  const { user } = useAuth();
  const fullName = user?.fullName || user?.full_name || 'Priya Sharma';
  const email = user?.email || 'priya@stagelink.com';
  const role = user?.role || 'support_agent';
  const isAgent = role === 'support_agent';

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Support Agent Profile
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 font-medium">
          Personal identification, role assignments, and security credentials.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-[#F7E7EC] shadow-sm p-6 sm:p-8 space-y-6">
        {/* Header with Avatar */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-[#F7E7EC]">
          <img
            src={
              user?.avatar ||
              'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
            }
            alt={fullName}
            className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md ring-2 ring-pink-100"
          />
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-slate-900">{fullName}</h2>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FFF0F4] text-[#E91E63]">
                {isAgent ? 'Support Agent (Level 1)' : 'Support Lead (Level 2)'}
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-600 font-semibold text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Active & Online</span>
              </span>
            </div>
            <p className="text-xs text-slate-400">Department: Tier-1 Customer Resolution Desk</p>
          </div>
        </div>

        {/* Profile Information List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-700">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
            <Mail className="w-4 h-4 text-[#E91E63]" />
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Official Email</p>
              <p className="font-semibold text-slate-900">{email}</p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
            <User className="w-4 h-4 text-[#E91E63]" />
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">System Username</p>
              <p className="font-semibold text-slate-900 font-mono">
                {user?.username || email.split('@')[0]}
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
            <MapPin className="w-4 h-4 text-[#E91E63]" />
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Location Desk</p>
              <p className="font-semibold text-slate-900">{user?.location || 'Mumbai, India'}</p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
            <Calendar className="w-4 h-4 text-[#E91E63]" />
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Staff Onboarding</p>
              <p className="font-semibold text-slate-900">September 2026</p>
            </div>
          </div>
        </div>

        {/* Least Privilege Security Banner */}
        <div className="p-4 rounded-2xl bg-[#FFF8FA] border border-[#F7E7EC] text-xs text-slate-600 leading-relaxed space-y-1">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <Shield className="w-4 h-4 text-[#E91E63]" />
            <span>Principle of Least Privilege (PoLP) Active</span>
          </div>
          <p>
            Your account is assigned resolution authority for tickets explicitly routed to you. You do not hold platform administration or billing disbursement credentials.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SupportProfilePage;

