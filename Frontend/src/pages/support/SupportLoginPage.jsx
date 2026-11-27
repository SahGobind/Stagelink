import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Clapperboard,
  Shield,
  ShieldAlert,
  Lock,
  Mail,
  ArrowRight,
  AlertCircle,
  Headphones,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const SupportLoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [identifier, setIdentifier] = useState('priya');
  const [password, setPassword] = useState('Admin@123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const from = location.state?.from?.pathname || '/support/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const loggedUser = await login(identifier.trim(), password);
      const role = loggedUser?.role;

      if (
        role === 'support_agent' ||
        role === 'support_lead' ||
        role === 'super_admin' ||
        role === 'admin' ||
        role === 'operations'
      ) {
        navigate(from, { replace: true });
      } else {
        setError('Access Denied: This portal is strictly restricted to StageLink Support Personnel.');
      }
    } catch (err) {
      setError(err?.message || 'Authentication failed. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const fillQuickCredentials = (demoUsername, demoPassword) => {
    setIdentifier(demoUsername);
    setPassword(demoPassword);
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#FFF8FA] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Soft Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-pink-200/40 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[200px] bg-rose-200/40 blur-[100px] rounded-full pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center">
          <div className="w-14 h-14 rounded-3xl bg-gradient-to-tr from-[#E91E63] to-[#FF4B82] flex items-center justify-center text-white shadow-xl shadow-pink-500/25">
            <Clapperboard className="w-7 h-7" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          StageLink Support Portal
        </h2>
        <p className="mt-2 text-center text-xs sm:text-sm text-slate-500">
          Clean & Production-Ready Customer Resolution Hub
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4 sm:px-0">
        <div className="bg-white border border-[#F7E7EC] py-8 px-6 shadow-xl rounded-3xl sm:px-10">
          {error && (
            <div className="mb-6 p-3.5 rounded-2xl bg-red-50 border border-red-200 flex items-start gap-3 text-red-600 text-xs sm:text-sm">
              <AlertCircle className="w-5 h-5 shrink-0 text-red-500 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Support Username or Email *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="priya or agent@stagelink.com"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200/80 rounded-2xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-[#E91E63] transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Password *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200/80 rounded-2xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500/20 focus:border-[#E91E63] transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 rounded-2xl font-bold text-sm text-white bg-[#E91E63] hover:bg-[#D81B60] focus:outline-none focus:ring-2 focus:ring-pink-500/50 shadow-lg shadow-pink-500/30 transition flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <span>Authenticating Credentials...</span>
              ) : (
                <>
                  <span>Sign In to Support Center</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Login Credentials */}
          <div className="mt-8 pt-6 border-t border-[#F7E7EC]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3 text-center">
              Quick 1-Click Role Login
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => fillQuickCredentials('priya', 'Admin@123')}
                className="p-3 rounded-2xl border border-pink-200 bg-[#FFF0F4] hover:bg-[#FFE3EC] text-left transition flex flex-col"
              >
                <div className="flex items-center gap-1.5 text-[#E91E63] text-xs font-bold">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Priya (Agent)</span>
                </div>
                <span className="text-[11px] text-slate-500 mt-0.5 truncate font-mono">
                  priya / Admin@123
                </span>
              </button>

              <button
                type="button"
                onClick={() => fillQuickCredentials('lead', 'Admin@123')}
                className="p-3 rounded-2xl border border-purple-200 bg-purple-50/70 hover:bg-purple-100 text-left transition flex flex-col"
              >
                <div className="flex items-center gap-1.5 text-purple-700 text-xs font-bold">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Lead (Manager)</span>
                </div>
                <span className="text-[11px] text-slate-500 mt-0.5 truncate font-mono">
                  lead / Admin@123
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportLoginPage;
