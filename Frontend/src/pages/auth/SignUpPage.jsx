import React, { useState, lazy, Suspense } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Eye,
  EyeOff,
  Sparkles,
  AlertCircle,
  Building2,
  UserCheck,
  Globe,
  Info,
  ShieldCheck,
  User,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import GoogleAuthButton from '../../components/auth/GoogleAuthButton';
import { authService } from '../../services/authService';
import { apiRequest } from '../../services/api';
import Input from '../../components/common/Input';
import Checkbox from '../../components/common/Checkbox';
import PasswordStrengthIndicator from '../../components/common/PasswordStrengthIndicator';
import TiltCard3D from '../../components/common/TiltCard3D';
import MagneticButton from '../../components/common/MagneticButton';
import { motion, AnimatePresence } from 'framer-motion';

const AuthScene3D = lazy(() => import('../../components/auth/AuthScene3D'));

// 1. Candidate Registration Schema
const candidateSignUpSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, { message: 'Full name must be at least 2 characters long' })
      .max(60, { message: 'Full name cannot exceed 60 characters' }),
    email: z
      .string()
      .trim()
      .email({ message: 'Please enter a valid email address' }),
    phoneNumber: z
      .string()
      .trim()
      .min(10, { message: 'Please enter a valid phone number (at least 10 digits)' })
      .regex(/^[0-9+\s\-()]{10,18}$/, { message: 'Phone number format is invalid' }),
    password: z
      .string()
      .min(8, { message: 'Password must be at least 8 characters long' })
      .regex(/[A-Z]/, { message: 'Password must contain at least one uppercase letter (A-Z)' })
      .regex(/[a-z]/, { message: 'Password must contain at least one lowercase letter (a-z)' })
      .regex(/[0-9]/, { message: 'Password must contain at least one number (0-9)' })
      .regex(/[!@#$%^&*()_+\-=[\]{}|;:,.<>?~/]/, { message: 'Password must contain at least one special symbol (!@#$...)' }),
    confirmPassword: z
      .string()
      .min(1, { message: 'Please confirm your password' }),
    agreeToTerms: z
      .union([z.boolean(), z.string().transform((v) => v === 'on' || v === 'true')])
      .refine((val) => val === true, {
        message: 'You must agree to the Terms of Service and Privacy Policy',
      }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

// 2. Recruiter / Production Company Registration Schema
const recruiterSignUpSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, { message: 'Recruiter full name is required (at least 2 characters)' })
      .max(80, { message: 'Full name cannot exceed 80 characters' }),
    companyName: z
      .string()
      .trim()
      .min(2, { message: 'Production Company name is required' }),
    email: z
      .string()
      .trim()
      .min(1, { message: 'Business email address is required' })
      .email({ message: 'Please enter a valid business email address' }),
    phoneNumber: z
      .string()
      .trim()
      .optional()
      .refine(
        (val) => !val || /^[0-9+\s\-()]{10,20}$/.test(val),
        { message: 'Phone number format is invalid (include country code)' }
      ),
    password: z
      .string()
      .min(8, { message: 'Password must be at least 8 characters long' })
      .regex(/[A-Z]/, { message: 'Password must contain at least one uppercase letter (A-Z)' })
      .regex(/[a-z]/, { message: 'Password must contain at least one lowercase letter (a-z)' })
      .regex(/[0-9]/, { message: 'Password must contain at least one number (0-9)' })
      .regex(/[!@#$%^&*()_+\-=[\]{}|;:,.<>?~/]/, { message: 'Password must contain at least one special symbol (!@#$...)' }),
    confirmPassword: z
      .string()
      .min(1, { message: 'Please confirm your password' }),
    agreeToTerms: z
      .union([z.boolean(), z.string().transform((v) => v === 'on' || v === 'true')])
      .refine((val) => val === true, {
        message: 'You must accept the Terms of Service and Privacy Policy',
      }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

const SignUpPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { register: registerAccount } = useAuth();

  const isRoleRecruiterParam =
    searchParams.get('role') === 'recruiter' ||
    searchParams.get('role') === 'admin' ||
    searchParams.get('from') === 'production' ||
    searchParams.get('redirect') === '/post-job';

  const redirectParam = searchParams.get('redirect');
  const [activeTab, setActiveTab] = useState(isRoleRecruiterParam ? 'recruiter' : 'candidate');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitBurst, setSubmitBurst] = useState(false);
  const [formShakeKey, setFormShakeKey] = useState(0);
  const [registrationSuccess, setRegistrationSuccess] = useState(null);

  // Form for candidate
  const candidateForm = useForm({
    resolver: zodResolver(candidateSignUpSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phoneNumber: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false,
    },
  });

  // Form for recruiter
  const recruiterForm = useForm({
    resolver: zodResolver(recruiterSignUpSchema),
    defaultValues: {
      fullName: '',
      companyName: '',
      email: '',
      phoneNumber: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false,
    },
  });

  const watchedCandidatePassword = candidateForm.watch('password');
  const watchedCandidateFullName = candidateForm.watch('fullName');
  const watchedCandidateEmail = candidateForm.watch('email');

  const watchedRecruiterPassword = recruiterForm.watch('password');
  const watchedRecruiterFullName = recruiterForm.watch('fullName');
  const watchedRecruiterEmail = recruiterForm.watch('email');

  const onCandidateSubmit = async (data) => {
    setServerError('');
    setIsSubmitting(true);
    try {
      await registerAccount({
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        phoneNumber: data.phoneNumber,
        role: 'candidate',
      });
      setSubmitBurst(true);
      await new Promise((r) => setTimeout(r, 420));
      // Whenever anyone registers, email verification is strictly required
      navigate(
        `/verify-email?email=${encodeURIComponent(data.email)}&role=candidate&name=${encodeURIComponent(data.fullName)}${
          redirectParam ? `&redirect=${encodeURIComponent(redirectParam)}` : '&redirect=/candidate/profile/setup'
        }`,
        { replace: true }
      );
    } catch (err) {
      setServerError(err.message || 'Failed to create performer account. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const onRecruiterSubmit = async (data) => {
    setServerError('');
    setIsSubmitting(true);

    try {
      await registerAccount({
        fullName: data.fullName.trim(),
        companyName: data.companyName.trim(),
        email: data.email.trim().toLowerCase(),
        phoneNumber: data.phoneNumber ? data.phoneNumber.trim() : '',
        country: 'India',
        website: '',
        password: data.password,
        confirmPassword: data.confirmPassword,
        agreeToTerms: true,
        role: 'recruiter',
      });

      setSubmitBurst(true);
      await new Promise((r) => setTimeout(r, 420));
      // Whenever anyone registers, email verification is strictly required
      navigate(
        `/verify-email?email=${encodeURIComponent(data.email.trim().toLowerCase())}&role=recruiter&name=${encodeURIComponent(data.fullName)}&company=${encodeURIComponent(data.companyName)}${
          redirectParam ? `&redirect=${encodeURIComponent(redirectParam)}` : '&redirect=/admin/dashboard'
        }`,
        { replace: true }
      );
    } catch (err) {
      setServerError(err.message || 'Failed to create recruiter profile. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSuccess = (loggedUser) => {
    if (activeTab === 'recruiter' || loggedUser?.role === 'recruiter' || loggedUser?.role === 'admin') {
      navigate(redirectParam || '/admin/dashboard', { replace: true });
    } else {
      navigate(redirectParam || '/candidate/profile/setup', { replace: true });
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 text-left relative">
      {/* Subtle Noise Texture Overlay */}
      <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none auth-noise-bg" />

      {/* 3D Animated Auth Background Scene */}
      <Suspense fallback={null}>
        <AuthScene3D />
      </Suspense>

      <motion.div
        initial={{ opacity: 0, y: 28, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformPerspective: 1100 }}
      >
        <TiltCard3D maxTilt={6} idleFloat className="relative z-10 auth-glass-card auth-glass-scope rounded-3xl p-7 sm:p-10 space-y-6 overflow-hidden group">
        {/* Ambient illumination */}
        <div className="absolute -top-12 -right-12 w-56 h-56 bg-[#A3E635]/10 rounded-full blur-3xl pointer-events-none" />

        {registrationSuccess ? (
          <div className="text-center py-4 space-y-6">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border-4 border-emerald-100 shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Registration Complete
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-brand-navy">
                Account Created Successfully!
              </h2>
              <p className="text-xs sm:text-sm text-brand-text-secondary max-w-md mx-auto">
                Your Casting Director account for <strong className="text-gray-900 font-semibold">{registrationSuccess.companyName}</strong> has been registered in StageLink.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 sm:p-5 text-left border border-gray-200 space-y-2 max-w-md mx-auto text-xs">
              <div className="flex justify-between py-1 border-b border-gray-200/60">
                <span className="text-gray-500">Company Name</span>
                <span className="font-semibold text-gray-900">{registrationSuccess.companyName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-200/60">
                <span className="text-gray-500">Contact Person</span>
                <span className="font-semibold text-gray-900">{registrationSuccess.fullName}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-500">Login Email</span>
                <span className="font-semibold text-gray-900">{registrationSuccess.email}</span>
              </div>
            </div>

            <div className="pt-2 space-y-3 max-w-md mx-auto">
              <Link
                to={`/login?role=recruiter&email=${encodeURIComponent(registrationSuccess.email)}`}
                className="w-full py-3.5 px-6 bg-brand-pink hover:bg-brand-pink-hover text-white text-sm font-bold rounded-xl shadow-3d-button-pink hover:shadow-3d-pink active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
              >
                <span>Go to Casting Director Login</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="flex items-center justify-center gap-4 text-xs text-gray-500 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setRegistrationSuccess(null);
                    recruiterForm.reset();
                  }}
                  className="hover:underline text-gray-600 font-medium cursor-pointer"
                >
                  Register another account
                </button>
                <span>•</span>
                <Link to="/" className="hover:underline text-gray-600 font-medium">
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Heading */}
            <div className="space-y-1.5 mb-5">
              <h2 className="text-2xl sm:text-3xl font-bold font-sans text-white tracking-tight">
                {activeTab === 'recruiter' ? 'Register as Company / Casting Director' : 'Register as Candidate'}
              </h2>
            </div>

            {/* Role Switcher Tabs with Sliding Lime Pill */}
            <div className="relative flex p-1.5 bg-white/[0.04] rounded-2xl border border-white/10 backdrop-blur-md mb-6">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('candidate');
                  setServerError('');
                }}
                className={`relative z-10 flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'candidate'
                    ? 'text-neutral-950'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {activeTab === 'candidate' && (
                  <motion.span
                    layoutId="auth-role-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-[#A3E635] rounded-xl shadow-[0_0_20px_rgba(163,230,53,0.35)] -z-10"
                  />
                )}
                <User className="w-4 h-4" />
                <span>Candidate</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('recruiter');
                  setServerError('');
                }}
                className={`relative z-10 flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'recruiter'
                    ? 'text-neutral-950'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {activeTab === 'recruiter' && (
                  <motion.span
                    layoutId="auth-role-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-[#A3E635] rounded-xl shadow-[0_0_20px_rgba(163,230,53,0.35)] -z-10"
                  />
                )}
                <Building2 className="w-4 h-4" />
                <span>Company / Casting Director</span>
              </button>
            </div>

        {/* Server Error Message */}
        {serverError && (
          <div className="p-3 bg-red-500/10 border border-red-500/35 text-red-300 rounded-xl text-xs font-medium flex items-center gap-2 animate-auth-shake shadow-[0_0_20px_rgba(239,68,68,0.15)]">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{serverError}</span>
          </div>
        )}

        {/* ================= RECRUITER / CASTING DIRECTOR REGISTRATION FORM ================= */}
        <AnimatePresence mode="wait">
        {activeTab === 'recruiter' && (
          <motion.form
            key={`recruiter-${formShakeKey}`}
            initial={{ opacity: 0, rotateY: 6, y: 8 }}
            animate={{ opacity: 1, rotateY: 0, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformPerspective: 1000 }}
            onSubmit={recruiterForm.handleSubmit(onRecruiterSubmit, () => setFormShakeKey((k) => k + 1))}
            className={`space-y-4 ${formShakeKey > 0 ? 'animate-auth-shake' : ''}`}
            noValidate
          >
            {/* Casting Director Full Name */}
            <Input
              label="Casting Director Full Name"
              placeholder="e.g. Marcus Sterling"
              required
              error={recruiterForm.formState.errors.fullName?.message}
              {...recruiterForm.register('fullName')}
            />

            {/* Company / Production Name */}
            <Input
              label="Company / Production Name"
              placeholder="e.g. Apex Vision Studios / Silverline Pictures"
              required
              error={recruiterForm.formState.errors.companyName?.message}
              {...recruiterForm.register('companyName')}
            />

            {/* Business Email & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Business Email Address"
                type="email"
                placeholder="recruiter@production.com"
                required
                error={recruiterForm.formState.errors.email?.message}
                {...recruiterForm.register('email')}
              />

              <Input
                label="Phone Number (with Country Code)"
                type="tel"
                placeholder="+91 98765 43210 or +44 20 7946 0912"
                error={recruiterForm.formState.errors.phoneNumber?.message}
                {...recruiterForm.register('phoneNumber')}
              />
            </div>

            {/* Password */}
            <Input
              label="Password (min 8 characters)"
              type={showPassword ? 'text' : 'password'}
              placeholder="Choose a strong password"
              required
              error={recruiterForm.formState.errors.password?.message}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="text-neutral-400 hover:text-[#A3E635] focus:outline-none p-1 cursor-pointer transition-colors"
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
              }
              {...recruiterForm.register('password')}
            />

            {/* Password Security Strength Checklist */}
            <PasswordStrengthIndicator
              password={watchedRecruiterPassword}
              userInfo={{ fullName: watchedRecruiterFullName, email: watchedRecruiterEmail }}
            />

            {/* Confirm Password */}
            <Input
              label="Confirm Password"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Re-enter password"
              required
              error={recruiterForm.formState.errors.confirmPassword?.message}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  className="text-neutral-400 hover:text-[#A3E635] focus:outline-none p-1 cursor-pointer transition-colors"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={showConfirmPassword ? 'hide-c' : 'show-c'}
                      initial={{ opacity: 0, scale: 0.65, rotate: -20 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.65, rotate: 20 }}
                      transition={{ duration: 0.15 }}
                      className="inline-flex"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </motion.span>
                  </AnimatePresence>
                </button>
              }
              {...recruiterForm.register('confirmPassword')}
            />

            {/* Terms and Privacy Consent */}
            <div className="pt-1">
              <Checkbox
                label={
                  <span className="text-xs text-neutral-300">
                    I agree to StageLink's{' '}
                    <a href="#terms" className="text-[#A3E635] font-semibold hover:underline">
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="#privacy" className="text-[#A3E635] font-semibold hover:underline">
                      Privacy Policy
                    </a>{' '}
                    <span className="text-red-400">*</span>
                  </span>
                }
                error={recruiterForm.formState.errors.agreeToTerms?.message}
                {...recruiterForm.register('agreeToTerms')}
              />
            </div>

            {/* Submit Button */}
            <MagneticButton className="w-full" strength={0.18}>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-shine w-full py-3.5 bg-gradient-to-r from-[#BEF264] via-[#A3E635] to-[#84CC16] text-neutral-950 text-xs font-bold uppercase tracking-wider rounded-xl shadow-[0_0_25px_rgba(163,230,53,0.35)] hover:shadow-[0_0_35px_rgba(163,230,53,0.55)] transition-all mt-2 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {submitBurst ? (
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1.05, opacity: 1 }}
                    className="inline-flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Account Created!</span>
                  </motion.span>
                ) : isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-neutral-950/30 border-t-neutral-950 rounded-full animate-spin" />
                    <span>Registering Casting Director Account...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Register as Casting Director</span>
                  </>
                )}
              </button>
            </MagneticButton>
          </motion.form>
        )}

        {/* ================= CANDIDATE REGISTRATION FORM ================= */}
        {activeTab === 'candidate' && (
          <motion.form
            key={`candidate-${formShakeKey}`}
            initial={{ opacity: 0, rotateY: -6, y: 8 }}
            animate={{ opacity: 1, rotateY: 0, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformPerspective: 1000 }}
            onSubmit={candidateForm.handleSubmit(onCandidateSubmit, () => setFormShakeKey((k) => k + 1))}
            className={`space-y-3.5 ${formShakeKey > 0 ? 'animate-auth-shake' : ''}`}
            noValidate
          >
            <Input
              label="Full Name"
              placeholder="e.g. Sarah Jenkins"
              required
              error={candidateForm.formState.errors.fullName?.message}
              {...candidateForm.register('fullName')}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Email Address"
                type="email"
                placeholder="sarah@example.com"
                required
                error={candidateForm.formState.errors.email?.message}
                {...candidateForm.register('email')}
              />

              <Input
                label="Phone Number"
                type="tel"
                placeholder="+91 98765 43210"
                required
                error={candidateForm.formState.errors.phoneNumber?.message}
                {...candidateForm.register('phoneNumber')}
              />
            </div>

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="At least 8 characters"
              required
              error={candidateForm.formState.errors.password?.message}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="text-neutral-400 hover:text-[#A3E635] focus:outline-none p-1 cursor-pointer transition-colors"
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
              }
              {...candidateForm.register('password')}
            />

            {/* Password Security Strength Checklist */}
            <PasswordStrengthIndicator
              password={watchedCandidatePassword}
              userInfo={{ fullName: watchedCandidateFullName, email: watchedCandidateEmail }}
            />

            <Input
              label="Confirm Password"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Re-enter password"
              required
              error={candidateForm.formState.errors.confirmPassword?.message}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  className="text-neutral-400 hover:text-[#A3E635] focus:outline-none p-1 cursor-pointer transition-colors"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={showConfirmPassword ? 'hide-c' : 'show-c'}
                      initial={{ opacity: 0, scale: 0.65, rotate: -20 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.65, rotate: 20 }}
                      transition={{ duration: 0.15 }}
                      className="inline-flex"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </motion.span>
                  </AnimatePresence>
                </button>
              }
              {...candidateForm.register('confirmPassword')}
            />

            <div className="pt-1">
              <Checkbox
                label={
                  <span className="text-xs text-neutral-300">
                    I agree to the{' '}
                    <a href="#terms" className="text-[#A3E635] font-semibold hover:underline">
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="#privacy" className="text-[#A3E635] font-semibold hover:underline">
                      Privacy Policy
                    </a>{' '}
                    <span className="text-red-400">*</span>
                  </span>
                }
                error={candidateForm.formState.errors.agreeToTerms?.message}
                {...candidateForm.register('agreeToTerms')}
              />
            </div>

            <MagneticButton className="w-full" strength={0.18}>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-shine w-full py-3.5 bg-gradient-to-r from-[#BEF264] via-[#A3E635] to-[#84CC16] text-neutral-950 text-xs font-bold uppercase tracking-wider rounded-xl shadow-[0_0_25px_rgba(163,230,53,0.35)] hover:shadow-[0_0_35px_rgba(163,230,53,0.55)] active:translate-y-0.5 transition-all mt-3 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {submitBurst ? (
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1.05, opacity: 1 }}
                    className="inline-flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Account Created!</span>
                  </motion.span>
                ) : isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-neutral-950/30 border-t-neutral-950 rounded-full animate-spin" />
                    <span>Creating Candidate Account...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Create Candidate Account</span>
                  </>
                )}
              </button>
            </MagneticButton>
          </motion.form>
        )}
        </AnimatePresence>

        {/* Direct Google Sign-Up (Bottom) */}
        <div className="mt-5 space-y-4">
          <div className="relative flex items-center justify-center">
            <div className="border-t border-white/10 w-full" />
            <span className="bg-[#0B1016] px-3 text-[11px] font-bold uppercase tracking-wider text-neutral-400 rounded-full">
              or
            </span>
          </div>
          <GoogleAuthButton
            role={activeTab}
            variant="glass"
            buttonText={activeTab === 'recruiter' ? 'Register with Google as Casting Director' : 'Register with Google as Candidate'}
            onSuccess={handleGoogleSuccess}
          />
        </div>
        </>
      )}

        {/* Sign In Link */}
        <div className="text-center text-xs text-neutral-400 pt-3 border-t border-white/10">
          Already have an account?{' '}
          <Link
            to={`/login?${new URLSearchParams({
              ...(activeTab === 'recruiter' ? { role: 'recruiter' } : {}),
              ...(redirectParam ? { redirect: redirectParam } : {}),
            }).toString()}`}
            className="font-bold text-[#A3E635] hover:underline"
          >
            Sign In here
          </Link>
        </div>
      </TiltCard3D>
      </motion.div>
    </div>
  );
};

export default SignUpPage;
