import React from 'react';
import { Link } from 'react-router-dom';
import {
  Film,
  Sparkles,
  ShieldCheck,
  Lock,
  Users,
  Building2,
  ArrowRight,
  CheckCircle2,
  Search,
  Send,
  Calendar,
  UserCheck,
  Globe,
  Music,
  Palette,
  Award,
} from 'lucide-react';
import PageContainer from '../../components/layout/PageContainer';
import BackButton from '../../components/common/BackButton';
import ScrollReveal from '../../components/common/ScrollReveal';

const AboutPage = () => {
  const disciplines = [
    {
      icon: Film,
      title: 'Film, TV & OTT Originals',
      desc: 'Feature films, streaming series, web originals, and independent cinema castings.',
    },
    {
      icon: Music,
      title: 'Music, Voice & Scoring',
      desc: 'Playback vocalists, film composers, instrumentalists, and multilingual voice artists.',
    },
    {
      icon: Sparkles,
      title: 'Dance, Theatre & Comedy',
      desc: 'Classical & contemporary dancers, choreographers, stage actors, and stand-up talent.',
    },
    {
      icon: Palette,
      title: 'Key Art & Visual Creators',
      desc: 'Poster designers, title sequence artists, and creative production specialists.',
    },
  ];

  const steps = [
    {
      num: '01',
      title: 'Setup & Publish',
      candidateText: 'Artists build verified portfolios with headshots, showreels, and discipline tags.',
      companyText: 'Casting directors post vetted roles with character breakdowns, pay, and scripts.',
      icon: UserCheck,
    },
    {
      num: '02',
      title: 'Smart Discovery',
      candidateText: 'Performers browse verified casting calls filtered by role, pay, and location.',
      companyText: 'Studios scout talent using AI match scores, languages, and reel previews.',
      icon: Search,
    },
    {
      num: '03',
      title: 'Digital Audition',
      candidateText: 'Submit self-tape auditions remotely from anywhere â€” no expensive travel needed.',
      companyText: 'Review organized submissions side-by-side with private casting room notes.',
      icon: Send,
    },
    {
      num: '04',
      title: 'Callback & Cast',
      candidateText: 'Track every stage live (Applied â†’ Reviewed â†’ Shortlisted â†’ Callback) in real time.',
      companyText: 'Move candidates through pipeline stages, schedule callbacks, and finalize cast.',
      icon: Calendar,
    },
  ];

  const trustHighlights = [
    {
      icon: ShieldCheck,
      title: '100% Vetted Production Houses',
      desc: 'Every production company and casting call goes through manual verification before going live â€” protecting artists from fake calls and scams.',
    },
    {
      icon: Award,
      title: 'Direct Studio Reach, Zero Middlemen',
      desc: 'No agency gatekeeping or hidden commissions. Your portfolio, showreel, and self-tapes go straight to decision-making casting directors.',
    },
    {
      icon: Lock,
      title: 'Protected Media & Contact Privacy',
      desc: 'Personal phone numbers, audition tapes, and private documents stay encrypted and are only visible to authorized production teams you apply to.',
    },
  ];

  return (
    <div className="space-y-10 sm:space-y-12 pb-12 text-left text-neutral-100 font-sans">
      {/* 1. HERO SECTION */}
      <section className="pt-8 pb-10 border-b border-neutral-800/70 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-20 right-0 w-[480px] h-[480px] rounded-full blur-3xl pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at center, rgba(163, 230, 53, 0.14) 0%, transparent 70%)',
          }}
        />
        <PageContainer className="py-0 space-y-5 relative z-10">
          <div>
            <BackButton fallback="/" variant="dark" />
          </div>

          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-bold text-[#A3E635] uppercase tracking-widest block">
              About StageLink
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-[-0.025em] leading-[1.1]">
              The Global Casting Stage for{' '}
              <span className="text-[#A3E635]">Performers &amp; Studios.</span>
            </h1>
            <div className="w-12 h-1 rounded-full bg-[#A3E635]" />
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
              StageLink is an international creative hiring and casting platform built to connect actors, musicians, dancers, voice artists, and visual creators directly with verified film studios, OTT platforms, and production houses across 12+ global hubs.
            </p>
          </div>

          {/* Quick Platform Pillars */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2 text-xs font-semibold text-neutral-200">
            <div className="flex items-center gap-2.5 bg-[#111821]/90 border border-neutral-800 rounded-xl px-4 py-3">
              <CheckCircle2 className="w-4 h-4 text-[#A3E635] shrink-0" />
              <span>100% Verified Castings</span>
            </div>
            <div className="flex items-center gap-2.5 bg-[#111821]/90 border border-neutral-800 rounded-xl px-4 py-3">
              <Globe className="w-4 h-4 text-[#A3E635] shrink-0" />
              <span>12+ Global Film Hubs</span>
            </div>
            <div className="flex items-center gap-2.5 bg-[#111821]/90 border border-neutral-800 rounded-xl px-4 py-3">
              <Sparkles className="w-4 h-4 text-[#A3E635] shrink-0" />
              <span>AI Match &amp; Shortlisting</span>
            </div>
            <div className="flex items-center gap-2.5 bg-[#111821]/90 border border-neutral-800 rounded-xl px-4 py-3">
              <ShieldCheck className="w-4 h-4 text-[#A3E635] shrink-0" />
              <span>Zero Middlemen Fees</span>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 2. CREATIVE DISCIPLINES WE POWER */}
      <section>
        <PageContainer className="py-0 space-y-6">
          <div className="text-left space-y-1.5">
            <span className="text-xs font-bold text-[#A3E635] uppercase tracking-widest block">
              Built for Every Craft
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              One Platform Across Creative Disciplines
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl">
              From Bollywood &amp; South Indian cinema to Hollywood, UK, and European co-productions â€” StageLink powers hiring across screen, stage, sound, and design.
            </p>
          </div>

          <ScrollReveal variant="fadeUp">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {disciplines.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="bg-[#111821]/90 p-5 sm:p-6 rounded-2xl border border-neutral-800 hover:border-[#A3E635]/40 transition-all space-y-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#A3E635]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white">{item.title}</h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </PageContainer>
      </section>

      {/* 3. DUAL-PILLAR ECOSYSTEM */}
      <section>
        <PageContainer className="py-0 space-y-6">
          <div className="text-left space-y-1.5">
            <span className="text-xs font-bold text-[#A3E635] uppercase tracking-widest block">
              The StageLink Ecosystem
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Built Symmetrically for Artists &amp; Production Houses
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl">
              Two sides of the creative industry working together in complete transparency â€” from first audition tape to final callback.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Card 1: Candidate Side */}
            <div className="bg-[#111821]/95 p-6 sm:p-7 rounded-3xl border border-neutral-800 shadow-xl hover:border-[#A3E635]/40 transition-all flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-[#A3E635]/10 border border-[#A3E635]/30 flex items-center justify-center text-[#A3E635]">
                    <Users className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 bg-neutral-900 border border-neutral-700/80 rounded-full text-[#A3E635]">
                    For Artists &amp; Performers
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold text-white">
                    Showcase Your Craft &amp; Get Cast Faster
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Build a verified digital portfolio, discover paid casting calls, submit remote self-tapes, and track every application stage live.
                  </p>
                </div>

                <div className="space-y-2.5 pt-1 text-xs text-neutral-300">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#A3E635] shrink-0 mt-0.5" />
                    <span><strong>Verified Portfolios:</strong> Present headshots, showreels, physical breakdowns, and credits in one place.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#A3E635] shrink-0 mt-0.5" />
                    <span><strong>Live Application Stepper:</strong> See when studios view, shortlist, or invite you for callbacks.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#A3E635] shrink-0 mt-0.5" />
                    <span><strong>Direct Casting Chat:</strong> Communicate safely with verified production teams without middlemen.</span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Link
                  to="/signup?role=candidate&redirect=/candidate/profile/setup"
                  className="w-full inline-flex items-center justify-center px-6 py-3 bg-[#A3E635] hover:bg-[#84CC16] text-neutral-950 text-xs font-bold rounded-xl shadow-md transition-all gap-2"
                >
                  <span>Join as Performer</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Card 2: Company Side */}
            <div className="bg-[#111821]/95 p-6 sm:p-7 rounded-3xl border border-neutral-800 shadow-xl hover:border-[#A3E635]/40 transition-all flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-neutral-900 border border-neutral-700 flex items-center justify-center text-[#A3E635]">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 bg-neutral-900 border border-neutral-700/80 rounded-full text-neutral-300">
                    For Production &amp; Studios
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold text-white">
                    Scout, Rank &amp; Cast Verified Talent
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Post casting calls in minutes, filter ranked applicants with AI match scores, and manage your hiring pipeline effortlessly.
                  </p>
                </div>

                <div className="space-y-2.5 pt-1 text-xs text-neutral-300">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#A3E635] shrink-0 mt-0.5" />
                    <span><strong>AI-Ranked Shortlisting:</strong> Automatically surface top-matching talent by skills, language, and availability.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#A3E635] shrink-0 mt-0.5" />
                    <span><strong>Pipeline &amp; Quick Drawer:</strong> Review reels, add private casting notes, and invite to auditions in 1 click.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#A3E635] shrink-0 mt-0.5" />
                    <span><strong>Global Talent Roster:</strong> Discover verified artists across India, UK, USA, and Europe.</span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Link
                  to="/signup?role=recruiter&redirect=/post-job"
                  className="w-full inline-flex items-center justify-center px-6 py-3 bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700 text-xs font-bold rounded-xl shadow-md transition-all gap-2"
                >
                  <span>Join as Company &amp; Production</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 4. HOW THEY CONNECT: 4-STEP SYMMETRICAL WORKFLOW */}
      <section className="py-10 sm:py-12 border-y border-neutral-800/80">
        <PageContainer className="py-0 space-y-6">
          <div className="text-left space-y-1.5">
            <span className="text-xs font-bold text-[#A3E635] uppercase tracking-widest block">
              The Synchronized Journey
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              How Artists &amp; Studios Connect in 4 Steps
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl">
              Every step is built to mirror both sides of the casting room, creating a fast, transparent workflow from day one.
            </p>
          </div>

          <ScrollReveal variant="fadeUp">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="bg-[#111821]/90 p-5 sm:p-6 rounded-3xl border border-neutral-800 shadow-xl flex flex-col justify-between hover:border-[#A3E635]/40 transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-2xl bg-neutral-900 border border-neutral-700/80 flex items-center justify-center text-[#A3E635]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-2xl font-bold text-neutral-600">
                          {step.num}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-white mb-3">
                        {step.title}
                      </h3>

                      <div className="space-y-2.5 text-[11px] leading-relaxed">
                        <div className="bg-neutral-900/80 p-2.5 rounded-xl border border-neutral-800">
                          <span className="text-[#A3E635] font-bold block mb-0.5">Artist:</span>
                          <p className="text-neutral-300">{step.candidateText}</p>
                        </div>
                        <div className="bg-neutral-900/80 p-2.5 rounded-xl border border-neutral-800">
                          <span className="text-neutral-200 font-bold block mb-0.5">Studio:</span>
                          <p className="text-neutral-400">{step.companyText}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </PageContainer>
      </section>

      {/* 5. TRUST & SECURITY FOR BOTH SIDES */}
      <section>
        <PageContainer className="py-0 space-y-6">
          <div className="text-left space-y-1.5">
            <span className="text-xs font-bold text-[#A3E635] uppercase tracking-widest block">
              Safety &amp; Transparency
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Safety for Performers. Authenticity for Studios.
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl">
              We hold every listing and profile on StageLink to strict verification and privacy standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {trustHighlights.map((t, idx) => {
              const Icon = t.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#111821]/90 p-6 rounded-3xl border border-neutral-800 shadow-lg space-y-3"
                >
                  <div className="w-11 h-11 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#A3E635]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">{t.title}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">{t.desc}</p>
                </div>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* 6. DUAL CALL TO ACTION */}
      <section>
        <PageContainer className="py-0">
          <div className="bg-gradient-to-br from-[#111821] to-[#121316] border border-neutral-800 rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#A3E635]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-2.5 max-w-xl text-left relative z-10">
              <span className="text-xs font-bold text-[#A3E635] uppercase tracking-widest block">
                Get Started Today
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Step Into the Spotlight or Cast Your Next Lead
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Whether you are an artist ready to be discovered or a production house seeking verified talent, StageLink is your direct casting partner.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0 relative z-10">
              <Link
                to="/signup?role=candidate&redirect=/candidate/profile/setup"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-[#A3E635] hover:bg-[#84CC16] text-neutral-950 text-xs font-bold rounded-full shadow-md transition-all gap-2"
              >
                <span>Join as Performer</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/signup?role=recruiter&redirect=/post-job"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700 text-xs font-bold rounded-full shadow-md transition-all gap-2"
              >
                <span>Join as Studio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </PageContainer>
      </section>
    </div>
  );
};

export default AboutPage;
