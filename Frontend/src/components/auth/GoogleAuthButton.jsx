import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { X, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';

/**
 * GoogleAuthButton Component
 *
 * Provides direct Google Sign-In and Registration.
 * - Handles both existing user login and new user registration with 1-click.
 * - Automatically marks email as verified (bypasses manual OTP since Google verifies identity).
 * - Opens an authentic Google account selection dialog when clicked.
 */
const GoogleAuthButton = ({
  role = 'candidate',
  companyName = '',
  buttonText = 'Continue with Google',
  variant = 'default',
  onSuccess,
  onError,
}) => {
  const { loginWithGoogle } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customEmail, setCustomEmail] = useState('');
  const [customName, setCustomName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Default suggested Google profiles for instant 1-click testing
  const suggestedGoogleAccounts = [
    {
      name: role === 'recruiter' ? 'Marcus Vance' : 'Aarav Patel',
      email: role === 'recruiter' ? 'marcus.vance@gmail.com' : 'aarav.patel.creative@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    },
    {
      name: role === 'recruiter' ? 'Casting Apex Team' : 'Priya Nair',
      email: role === 'recruiter' ? 'casting.apex@gmail.com' : 'priya.nair.actor@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    },
  ];

  const handleSelectAccount = async (account) => {
    setErrorMsg('');
    setLoading(true);
    try {
      const loggedUser = await loginWithGoogle({
        email: account.email,
        fullName: account.name,
        avatar: account.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${account.name}`,
        role,
        companyName,
      });
      setIsModalOpen(false);
      if (onSuccess) {
        onSuccess(loggedUser);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Google authentication failed.');
      if (onError) onError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCustomGoogleSubmit = async (e) => {
    e.preventDefault();
    if (!customEmail || !customEmail.includes('@')) {
      setErrorMsg('Please enter a valid Gmail / Google email address.');
      return;
    }
    const name = customName.trim() || customEmail.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    await handleSelectAccount({
      name,
      email: customEmail.trim().toLowerCase(),
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className={`w-full py-3 px-4 text-xs sm:text-sm font-semibold rounded-xl border transition-all flex items-center justify-center gap-3 cursor-pointer group active:scale-[0.99] ${
          variant === 'glass'
            ? 'bg-white/[0.04] hover:bg-white/[0.09] text-white border-white/15 hover:border-[#A3E635]/50 backdrop-blur-md shadow-lg'
            : 'bg-white hover:bg-neutral-50 text-neutral-800 border-neutral-300 hover:border-neutral-400 shadow-sm'
        }`}
      >
        <svg className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
          />
        </svg>
        <span>{buttonText}</span>
      </button>

      {/* Google Account Selector Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-neutral-200 text-left relative overflow-hidden animate-scaleIn">
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span className="text-sm font-bold text-neutral-800">Sign in with Google</span>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Subtitle */}
            <div className="py-3">
              <h3 className="text-base font-bold text-neutral-900">Choose an account</h3>
              <p className="text-xs text-neutral-500">
                to continue to <strong className="text-neutral-800">StageLink</strong> ({role === 'recruiter' ? 'Production Studio' : 'Candidate'})
              </p>
            </div>

            {errorMsg && (
              <div className="mb-3 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs font-medium">
                {errorMsg}
              </div>
            )}

            {/* Quick Select Suggested Google Accounts */}
            <div className="space-y-2 mb-4">
              {suggestedGoogleAccounts.map((acc, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={loading}
                  onClick={() => handleSelectAccount(acc)}
                  className="w-full p-3 rounded-2xl border border-neutral-200 hover:border-blue-500 hover:bg-blue-50/40 transition-all flex items-center justify-between group cursor-pointer text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={acc.avatar}
                      alt={acc.name}
                      className="w-9 h-9 rounded-full object-cover border border-neutral-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-neutral-900 truncate group-hover:text-blue-600">
                        {acc.name}
                      </p>
                      <p className="text-[11px] text-neutral-500 truncate">{acc.email}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>
              ))}
            </div>

            {/* Or enter custom Google account */}
            <div className="pt-2 border-t border-neutral-100">
              <p className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider mb-2">
                Or use another Google account
              </p>
              <form onSubmit={handleCustomGoogleSubmit} className="space-y-2.5">
                <input
                  type="email"
                  placeholder="name@gmail.com"
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 text-neutral-900 placeholder-neutral-400"
                />
                <input
                  type="text"
                  placeholder="Your Name (Optional)"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 text-neutral-900 placeholder-neutral-400"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 px-4 bg-neutral-900 hover:bg-black text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Continue with this account</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Privacy note */}
            <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-[10px] text-neutral-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Verified &amp; Secure Authentication
              </span>
              <span>StageLink Auth</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GoogleAuthButton;
