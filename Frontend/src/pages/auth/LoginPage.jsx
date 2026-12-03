import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  User,
  Shield,
  Briefcase,
  TrendingUp,
  AlertCircle,
  Building2,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import GoogleAuthButton from '../../components/auth/GoogleAuthButton';
import TiltCard3D from '../../components/common/TiltCard3D';
import MagneticButton from '../../components/common/MagneticButton';

const AuthScene3D = lazy(() => import('../../components/auth/AuthScene3D'));

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: 'Email address is required' })
    .email({ message: 'Please enter a valid email address' }),
  password: z
    .string()
    .min(1, { message: 'Password is required' }),
  rememberMe: z.boolean().optional(),
});

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState('');
  const [unverifiedEmail, setUnverifiedEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitBurst, setSubmitBurst] = useState(false);
  const [formShakeKey, setFormShakeKey] = useState(0);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const fromState = location.state?.from;
  const fromPath = typeof fromState === 'string' ? fromState : fromState?.pathname;
  const redirectParam = searchParams.get('redirect');
  const roleParam = searchParams.get('role');
  const isRegistered = searchParams.get('registered') === 'true';
  const registeredEmail = searchParams.get('email') || '';
  const isRedirectToAdmin = redirectParam === '/admin/dashboard' || fromPath === '/admin/dashboard';
  const isRedirectToPostJob = redirectParam === '/post-job' || fromPath === '/post-job' || roleParam === 'recruiter';
  const isRedirectToTalent =
    redirectParam?.startsWith('/talent') ||
    fromPath?.startsWith('/talent') ||
    redirectParam?.startsWith('/discover-talent') ||
    fromPath?.startsWith('/discover-talent');

  // Requirement 1: Only two user types on public login: Candidate / Artist & Recruiter / Production Company
  const [userType, setUserType] = useState(() => {
    if (roleParam === 'recruiter' || isRedirectToPostJob || isRedirectToAdmin || isRedirectToTalent) {
      return 'recruiter';
    }
    return 'candidate';
  });

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: searchParams.get('email') || '',
      password: '',
      rememberMe: false,
    },
  });

  useEffect(() => {
    const emailParam = searchParams.get('email');
    if (emailParam) {
      setValue('email', emailParam);
    }
    const role = searchParams.get('role');
    if (role === 'recruiter') {
      setUserType('recruiter');
    } else if (role === 'candidate') {
      setUserType('candidate');
    }
  }, [location.search, setValue]);

  const onSubmit = async (data) => {
    setServerError('');
    setUnverifiedEmail('');
    setLoading(true);
    try {
      const loggedUser = await login(data.email, data.password);

      const returnUrl = location.state?.from;
      const redirectQuery = searchParams.get('redirect');
      let targetPath;

      if (returnUrl) {
        const potentialPath = typeof returnUrl === 'string' ? returnUrl : returnUrl.pathname;
        if (potentialPath && potentialPath.startsWith('/admin') && loggedUser?.role === 'candidate') {
          targetPath = '/candidate/dashboard';
        } else if (potentialPath && potentialPath.startsWith('/candidate') && (loggedUser?.role === 'recruiter' || loggedUser?.role === 'admin')) {
          targetPath = '/admin/dashboard';
        } else {
          targetPath = potentialPath;
        }
      } else if (redirectQuery) {
        targetPath = redirectQuery;
      } else if (loggedUser?.role === 'operations') {
        targetPath = '/admin/operations/support';
      } else if (loggedUser?.role === 'admin' || loggedUser?.role === 'recruiter') {
        targetPath = '/admin/dashboard';
      } else if (isRegistered && loggedUser?.role === 'candidate') {
        targetPath = '/candidate/profile/setup';
      } else {
        targetPath = '/candidate/dashboard';
      }

      setSubmitBurst(true);
      await new Promise((r) => setTimeout(r, 380));
      navigate(targetPath, { replace: true });
    } catch (err) {
      if (err.code === 'EMAIL_NOT_VERIFIED' || (err.message && err.message.toLowerCase().includes('verify your email'))) {
        setUnverifiedEmail(data.email);
        setServerError('Your email address has not been verified yet. Please enter the 6-digit OTP code sent to your email.');
      } else {
        setServerError(err.message || 'Invalid email or password. Please verify your credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = (loggedUser) => {
    const returnUrl = location.state?.from;
    const redirectQuery = searchParams.get('redirect');
    let targetPath;

    if (returnUrl) {
      const potentialPath = typeof returnUrl === 'string' ? returnUrl : returnUrl.pathname;
      if (potentialPath && potentialPath.startsWith('/admin') && loggedUser?.role === 'candidate') {
        targetPath = '/candidate/dashboard';
      } else if (potentialPath && potentialPath.startsWith('/candidate') && (loggedUser?.role === 'recruiter' || loggedUser?.role === 'admin')) {
        targetPath = '/admin/dashboard';
      } else {
        targetPath = potentialPath;
      }
    } else if (redirectQuery) {
      targetPath = redirectQuery;
    } else if (loggedUser?.role === 'operations') {
      targetPath = '/admin/operations/support';
    } else if (loggedUser?.role === 'admin' || loggedUser?.role === 'recruiter') {
      targetPath = '/admin/dashboard';
    } else {
      targetPath = '/candidate/dashboard';
    }

    navigate(targetPath, { replace: true });
  };

  const features = [
    {
      icon: User,
      title: 'Genuine Opportunities',
      desc: 'Verified casting calls from trusted production houses.',
    },
    {
      icon: Shield,
      title: 'Safe & Secure',
      desc: 'Your data and profile are always protected.',
    },
    {
      icon: Briefcase,
      title: 'Easy Application',
      desc: 'Apply to multiple opportunities with just a few clicks.',
    },
    {
      icon: TrendingUp,
      title: 'Grow Your Career',
      desc: 'Get noticed and build long-term relationships in the industry.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative">
      {/* Subtle Noise Texture Overlay */}
      <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none auth-noise-bg" />

      {/* 3D Animated Auth Background Scene */}
      <Suspense fallback={null}>
        <AuthScene3D />
      </Suspense>

      {/* Centered 3D Floating Glass Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 28, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformPerspective: 1100 }}
        className="max-w-xl mx-auto relative z-10"
      >
      <TiltCard3D maxTilt={6} idleFloat className="auth-glass-card auth-glass-scope rounded-3xl p-7 sm:p-10 flex flex-col justify-center text-left relative overflow-hidden group">
        {/* Subtle Ambient Glow */}
        <div className="absolute -top-12 -right-12 w-56 h-56 bg-[#A3E635]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="space-y-1.5 mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold font-sans text-white tracking-tight">
            Welcome Back
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-medium">
            Log in to your account to explore casting calls, manage auditions, and continue your journey.
          </p>
        </div>


        {/* Production Returning Studio Banner */}
        {(isRedirectToAdmin || isRedirectToPostJob) && userType === 'recruiter' && (
          <div className="mb-5 p-3.5 bg-black text-white rounded-2xl flex items-center gap-3 shadow-xs">
            <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center font-bold text-xs shrink-0">
              <Building2 className="w-4 h-4 text-white" />
            </div>
            <p className="text-xs text-neutral-300">
              Log in to access your <strong className="text-white">Studio & Production Dashboard</strong>.
            </p>
          </div>
        )}

        {/* Registration Success Notification Banner */}
        {isRegistered && (
          <div className="mb-5 p-4 bg-emerald-50 border border-emerald-200 text-emerald-950 rounded-2xl flex items-start gap-3 shadow-xs animate-fadeIn">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0 text-emerald-700">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="text-xs space-y-1">
              <p className="font-bold text-sm text-emerald-900">
                Account Registered Successfully!
              </p>
              <p className="text-emerald-800 leading-relaxed">
                Your account for <strong className="text-emerald-950 font-semibold">{registeredEmail || 'your email'}</strong> has been created and securely saved in the database.
              </p>
              <p className="text-emerald-700 font-medium pt-0.5">
                Please enter your password below to log in and proceed.
              </p>
            </div>
          </div>
        )}

        {/* Server / Validation Error */}
        {serverError && (
          <div className="mb-4 p-3.5 bg-red-500/10 border border-red-500/35 text-red-300 rounded-2xl text-xs font-medium space-y-2 animate-auth-shake shadow-[0_0_20px_rgba(239,68,68,0.15)]">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
              <span>{serverError}</span>
            </div>
            {unverifiedEmail && (
              <div className="pt-1 pl-6">
                <Link
                  to={`/verify-email?email=${encodeURIComponent(unverifiedEmail)}&role=${userType}`}
                  className="inline-flex items-center gap-1 font-bold text-[#A3E635] hover:underline"
                >
                  <span>Click here to enter OTP and verify your email now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Login Form */}
        <form
          key={formShakeKey}
          onSubmit={handleSubmit(onSubmit, () => setFormShakeKey((k) => k + 1))}
          className={`space-y-4 ${formShakeKey > 0 ? 'animate-auth-shake' : ''}`}
          noValidate
        >
          {/* Email Address */}
          <div className="space-y-1.5">
            <label
              htmlFor="login-email"
              className="block text-xs font-semibold uppercase tracking-wider text-neutral-200"
            >
              Email Address <span className="text-red-400 font-bold">*</span>
            </label>
            <div className="relative rounded-xl">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder={
                  userType === 'recruiter'
                    ? 'e.g. casting@production.com'
                    : 'e.g. performer@example.com'
                }
                aria-invalid={!!errors.email}
                className="w-full pl-10 pr-4 py-2.5 bg-white/[0.04] border border-white/15 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none transition-all"
                {...register('email')}
              />
            </div>
            {errors.email && (
              <p className="text-xs text-red-400 font-medium">• {errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold uppercase tracking-wider text-neutral-200"
            >
              Password <span className="text-red-400 font-bold">*</span>
            </label>
            <div className="relative rounded-xl">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                aria-invalid={!!errors.password}
                className="w-full pl-10 pr-11 py-2.5 bg-white/[0.04] border border-white/15 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none transition-all"
                {...register('password')}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-neutral-400 hover:text-[#A3E635] focus:outline-none cursor-pointer transition-colors"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={showPassword ? 'hide' : 'show'}
                    initial={{ opacity: 0, scale: 0.65, rotate: -20 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.65, rotate: 20 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-red-400 font-medium">• {errors.password.message}</p>
            )}
          </div>

          {/* Keep me signed in & Forgot Password Row */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center space-x-2 cursor-pointer select-none">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-white/25 bg-white/5 text-[#A3E635] focus:ring-[#A3E635] accent-[#A3E635] cursor-pointer"
                {...register('rememberMe')}
              />
              <span className="text-xs text-neutral-300">Keep me signed in</span>
            </label>

            <Link
              to="/forgot-password"
              className="text-xs font-medium text-neutral-300 hover:text-[#A3E635] hover:underline transition-colors"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <MagneticButton className="w-full" strength={0.18}>
            <button
              type="submit"
              disabled={loading}
              className="btn-shine w-full py-3.5 bg-gradient-to-r from-[#BEF264] via-[#A3E635] to-[#84CC16] text-neutral-950 text-sm font-bold rounded-xl shadow-[0_0_25px_rgba(163,230,53,0.35)] hover:shadow-[0_0_35px_rgba(163,230,53,0.55)] active:translate-y-0.5 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 mt-3 cursor-pointer"
            >
              {submitBurst ? (
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1.05, opacity: 1 }}
                  className="inline-flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Signed In!</span>
                </motion.span>
              ) : loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-neutral-950/30 border-t-neutral-950 rounded-full animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </MagneticButton>
        </form>

        {/* Direct Google Sign-In (Bottom) */}
        <div className="mt-5 space-y-4">
          <div className="relative flex items-center justify-center">
            <div className="border-t border-white/10 w-full" />
            <span className="bg-[#0B1016] px-3 text-[11px] font-bold uppercase tracking-wider text-neutral-400 rounded-full">
              or
            </span>
          </div>
          <GoogleAuthButton
            role={userType}
            variant="glass"
            buttonText="Continue with Google"
            onSuccess={handleGoogleSuccess}
          />
        </div>

        {/* Bottom Sign Up Link */}
        <div className="text-center text-xs text-neutral-400 mt-6 pt-4 border-t border-white/10">
          Don't have an account?{' '}
          <Link
            to={`/signup${redirectParam ? `?redirect=${encodeURIComponent(redirectParam)}` : ''}`}
            className="font-bold text-[#A3E635] hover:underline"
          >
            Sign Up here
          </Link>
        </div>
      </TiltCard3D>
      </motion.div>

      {/* Bottom Section: Why Artists Choose StageLink */}
      <div className="pt-2 pb-4 relative z-10">
        <h3 className="text-2xl sm:text-3xl font-bold font-sans text-white text-center mb-6">
          Why Artists & Studios Choose StageLink
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <TiltCard3D
                key={idx}
                maxTilt={5}
                className="bg-[#111821]/80 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-[#A3E635]/40 shadow-xl transition-all flex flex-col items-center group"
              >
                <div className="w-12 h-12 rounded-full bg-[#A3E635]/10 border border-[#A3E635]/25 flex items-center justify-center text-[#A3E635] mb-4 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-white mb-1.5 font-sans">
                  {feat.title}
                </h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {feat.desc}
                </p>
              </TiltCard3D>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
