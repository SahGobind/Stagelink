import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import {
  Mail,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Building2,
  RefreshCw,
  AlertCircle,
  User,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const EmailVerificationPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { verifyEmail, resendVerification } = useAuth();

  const email = (searchParams.get('email') || '').trim();
  const role = searchParams.get('role') || 'candidate';
  const name = searchParams.get('name') || (role === 'recruiter' ? 'Production Recruiter' : 'Artist');
  const company = searchParams.get('company') || '';
  const redirectParam = searchParams.get('redirect');

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [resendStatus, setResendStatus] = useState('');
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [verifiedSuccess, setVerifiedSuccess] = useState(false);

  // Countdown timer for resending verification code
  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
    } else {
      setCanResend(true);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleOtpChange = (index, value) => {
    // Only accept numeric characters
    const cleanVal = value.replace(/[^0-9]/g, '');
    if (cleanVal.length > 1) {
      handlePastedDigits(cleanVal);
      return;
    }

    const updated = [...otp];
    updated[index] = cleanVal;
    setOtp(updated);
    setErrorMessage('');

    // Auto-focus next input
    if (cleanVal && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handlePastedDigits = (pastedStr) => {
    const digits = pastedStr.replace(/[^0-9]/g, '').slice(0, 6).split('');
    const updated = [...otp];
    digits.forEach((d, i) => {
      if (i < 6) updated[i] = d;
    });
    setOtp(updated);
    setErrorMessage('');
    const nextIdx = Math.min(digits.length, 5);
    const nextEl = document.getElementById(`otp-input-${nextIdx}`);
    if (nextEl) nextEl.focus();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text');
    if (pasted) {
      handlePastedDigits(pasted);
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleVerify = async (e) => {
    if (e) e.preventDefault();
    const fullCode = otp.join('').trim();

    if (fullCode.length !== 6) {
      setErrorMessage('Please enter the complete 6-digit verification code.');
      return;
    }

    if (!email) {
      setErrorMessage('Missing email address. Please sign up or log in again.');
      return;
    }

    setErrorMessage('');
    setIsVerifying(true);

    try {
      const verifiedUser = await verifyEmail(email, fullCode);
      setVerifiedSuccess(true);

      const targetPath =
        redirectParam ||
        (verifiedUser?.role === 'recruiter' || role === 'recruiter'
          ? '/admin/dashboard'
          : '/candidate/profile/setup');

      setTimeout(() => {
        navigate(targetPath, {
          replace: true,
          state: {
            message: `Welcome to StageLink, ${name}! Your email is verified and your account is active.`,
          },
        });
      }, 1200);
    } catch (err) {
      setErrorMessage(
        err.message || 'Verification failed. Please check your 6-digit code or request a new one.'
      );
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (!canResend || isResending || !email) return;

    setIsResending(true);
    setErrorMessage('');
    setResendStatus('');

    try {
      const res = await resendVerification(email);
      setResendStatus(res?.message || `A fresh 6-digit code was sent to ${email}`);
      setCountdown(30);
      setCanResend(false);
      setOtp(['', '', '', '', '', '']);
      const firstInput = document.getElementById('otp-input-0');
      if (firstInput) firstInput.focus();
    } catch (err) {
      setErrorMessage(err.message || 'Failed to resend code. Please try again shortly.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 text-left py-6">
      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-gray-100 space-y-6 relative overflow-hidden">
        {/* Glow decoration */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#A3E635]/5 rounded-full blur-3xl pointer-events-none" />

        {/* Verification Header */}
        <div className="flex items-center gap-4 border-b border-gray-100 pb-5">
          <div className="w-12 h-12 rounded-2xl bg-[#fff1ee] border border-[#A3E635]/20 text-[#A3E635] flex items-center justify-center shrink-0 shadow-sm">
            <Mail className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A3E635] bg-[#fff1ee] px-2.5 py-0.5 rounded-full border border-[#A3E635]/20">
                Email Verification Required
              </span>
              <span className="text-[10px] font-mono text-gray-400">Step 1 of 2</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold font-serif text-gray-900 mt-1">
              {role === 'recruiter' ? 'Verify Your Business Email' : 'Verify Your Email Address'}
            </h1>
          </div>
        </div>

        {/* Account Details Card */}
        <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-200/80 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-gray-800">
              {role === 'recruiter' ? (
                <>
                  <Building2 className="w-4 h-4 text-[#A3E635]" />
                  <span>{company || 'Production Studio'}</span>
                </>
              ) : (
                <>
                  <User className="w-4 h-4 text-[#A3E635]" />
                  <span>{name || 'Artist / Candidate'}</span>
                </>
              )}
            </div>
            <span className="text-[11px] font-mono text-gray-400 capitalize bg-white px-2 py-0.5 rounded-md border border-gray-200">
              {role}
            </span>
          </div>
          <p className="text-gray-600 leading-relaxed">
            We have sent a 6-digit confirmation code to{' '}
            <strong className="text-gray-900 font-bold">{email || 'your email'}</strong>. Please enter the
            code below to verify ownership and activate your StageLink profile.
          </p>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start gap-2.5 animate-fadeIn">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span className="font-medium">{errorMessage}</span>
          </div>
        )}

        {/* Resend Status Message */}
        {resendStatus && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2.5 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-medium">{resendStatus}</span>
          </div>
        )}

        {/* Success Banner */}
        {verifiedSuccess && (
          <div className="p-4 bg-emerald-50 border-2 border-emerald-400 rounded-2xl text-xs text-emerald-900 flex items-center gap-3 animate-fadeIn">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <p className="font-bold text-sm">Email Verified Successfully!</p>
              <p className="text-emerald-700">Redirecting to your StageLink dashboard...</p>
            </div>
          </div>
        )}

        {/* 6-digit Code Entry */}
        {!verifiedSuccess && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-gray-700">
                Enter 6-Digit Verification Code
              </label>
              <span className="text-[11px] text-gray-400">Valid for 15 minutes</span>
            </div>

            <div className="flex justify-between gap-2 sm:gap-3 max-w-md mx-auto">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  id={`otp-input-${idx}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  onPaste={handlePaste}
                  placeholder="Ã¢â‚¬Â¢"
                  disabled={isVerifying}
                  className="w-12 h-14 text-center text-xl font-bold font-mono bg-gray-50 border-2 border-gray-200 rounded-2xl focus:bg-white focus:outline-none focus:border-[#A3E635] focus:ring-4 focus:ring-[#A3E635]/10 transition-all text-gray-900 shadow-xs"
                />
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {!verifiedSuccess && (
          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={handleVerify}
              disabled={isVerifying || otp.join('').length !== 6}
              className="w-full py-3.5 px-6 bg-[#A3E635] hover:bg-[#e04825] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md shadow-[#A3E635]/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isVerifying ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Verifying Code...</span>
                </>
              ) : (
                <>
                  <span>Verify Email & Activate Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={handleResend}
                disabled={!canResend || isResending}
                className="inline-flex items-center gap-1.5 text-gray-600 hover:text-gray-900 font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isResending ? 'animate-spin' : ''}`} />
                <span>
                  {canResend
                    ? 'Resend Verification Code'
                    : `Resend code in ${countdown}s`}
                </span>
              </button>

              <Link
                to={role === 'recruiter' ? '/login?role=recruiter' : '/login'}
                className="text-[#A3E635] hover:underline font-bold"
              >
                Back to Sign In
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmailVerificationPage;
