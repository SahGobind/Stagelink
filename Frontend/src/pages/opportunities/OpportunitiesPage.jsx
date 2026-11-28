import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useLocation, Link } from 'react-router-dom';
import {
  Search,
  X,
  RotateCcw,
  ChevronDown,
  Filter,
  CheckCircle2,
  ShieldCheck,
  ArrowLeft,
  MapPin,
  Calendar,
  Briefcase,
  Building2,
  ArrowRight,
  Columns2,
  LayoutGrid,
  Banknote,
} from 'lucide-react';
import PageContainer from '../../components/layout/PageContainer';
import BackButton from '../../components/common/BackButton';
import OpportunityCard from '../../components/opportunities/OpportunityCard';
import EmptyState from '../../components/common/EmptyState';
import { mockOpportunities } from '../../data/mockOpportunities';
import { getCustomOpportunities } from '../../utils/paymentAccess';
import { castingService } from '../../services/castingService';

const OpportunitiesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  const isCandidateArea = location.pathname.startsWith('/candidate');
  const backFallback = isCandidateArea ? '/candidate/dashboard' : '/';
  const backLabel = isCandidateArea ? 'Back to Dashboard' : 'Back to Home';

  // URL param or initial category
  const initialCategory = searchParams.get('category') || 'all';

  // Filters & State
  const [search, setSearch] = useState(() => searchParams.get('search') || '');
  const [selectedProjectType, setSelectedProjectType] = useState(
    initialCategory !== 'all' ? initialCategory : ''
  );
  const [selectedTalentCategory, setSelectedTalentCategory] = useState('');
  const [selectedLocation, setSelectedLocation] = useState(() => searchParams.get('location') || '');
  const [selectedExperience, setSelectedExperience] = useState(() => searchParams.get('experience') || '');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedCompensationType, setSelectedCompensationType] = useState(() => searchParams.get('compensation') || '');
  const [selectedDeadline, setSelectedDeadline] = useState('');
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'relevant' | 'deadline'
  const [visibleCount, setVisibleCount] = useState(10);
  const [viewMode, setViewMode] = useState('split'); // 'split' | 'grid'
  const [selectedOppId, setSelectedOppId] = useState(null);

  // Available Filter Options
  const projectTypeOptions = [
    { value: '', label: 'All Project Categories' },
    { value: 'film-tv', label: 'Film & TV' },
    { value: 'advertising', label: 'Advertising / Commercials' },
    { value: 'modeling', label: 'Modeling & Fashion' },
    { value: 'music', label: 'Music & Music Videos' },
    { value: 'theatre', label: 'Theatre & Stage' },
    { value: 'digital-content', label: 'Digital Content & Web' },
    { value: 'voice-over', label: 'Voice-Over / Audio' },
    { value: 'other', label: 'Other Opportunities' },
  ];

  const talentCategoryOptions = [
    { value: '', label: 'All Talent Categories' },
    { value: 'actor', label: 'Actors' },
    { value: 'actress', label: 'Actresses' },
    { value: 'model', label: 'Models' },
    { value: 'dancer', label: 'Dancers' },
    { value: 'musician', label: 'Musicians' },
    { value: 'creator', label: 'Creators' },
    { value: 'voice', label: 'Voice Artists' },
    { value: 'presenter', label: 'Presenters' },
    { value: 'background', label: 'Background Artists' },
  ];

  const locationOptions = [
    { value: '', label: 'All Locations & Countries' },
    { value: 'mumbai', label: 'Mumbai, India' },
    { value: 'delhi', label: 'Delhi NCR, India' },
    { value: 'hyderabad', label: 'Hyderabad, India' },
    { value: 'bangalore', label: 'Bangalore, India' },
    { value: 'goa', label: 'Goa, India' },
    { value: 'kolkata', label: 'Kolkata, India' },
    { value: 'london', label: 'London, UK' },
    { value: 'budapest', label: 'Budapest, Hungary' },
    { value: 'los angeles', label: 'Los Angeles, USA' },
  ];

  const experienceOptions = [
    { value: '', label: 'All Experience Levels' },
    { value: 'freshers', label: 'Freshers OK' },
    { value: '1+ year', label: '1+ Year' },
    { value: '3+ years', label: '3+ Years' },
    { value: '5+ years', label: '5+ Years' },
  ];

  const languageOptions = [
    { value: '', label: 'All Languages' },
    { value: 'hindi', label: 'Hindi' },
    { value: 'english', label: 'English' },
    { value: 'telugu', label: 'Telugu' },
    { value: 'punjabi', label: 'Punjabi' },
    { value: 'kannada', label: 'Kannada' },
    { value: 'bengali', label: 'Bengali' },
    { value: 'urdu', label: 'Urdu' },
    { value: 'russian', label: 'Russian' },
  ];

  const compensationTypeOptions = [
    { value: '', label: 'All Compensation Types' },
    { value: 'paid', label: 'Paid' },
    { value: 'unpaid', label: 'Unpaid / Collaboration' },
    { value: 'expenses only', label: 'Expenses Only' },
    { value: 'negotiable', label: 'Negotiable' },
  ];

  const deadlineOptions = [
    { value: '', label: 'All Deadlines' },
    { value: 'active', label: 'Open / Not Expired' },
    { value: 'closing_soon', label: 'Closing Soon (≤ 7 Days)' },
  ];

  // Clear all filters
  const handleClearFilters = () => {
    setSearch('');
    setSelectedProjectType('');
    setSelectedTalentCategory('');
    setSelectedLocation('');
    setSelectedExperience('');
    setSelectedLanguage('');
    setSelectedCompensationType('');
    setSelectedDeadline('');
    setSortBy('newest');
    setVisibleCount(6);
    setSearchParams({});
  };

  const hasActiveFilters = Boolean(
    search ||
      selectedProjectType ||
      selectedTalentCategory ||
      selectedLocation ||
      selectedExperience ||
      selectedLanguage ||
      selectedCompensationType ||
      selectedDeadline
  );

  const [liveOpportunities, setLiveOpportunities] = useState(() => {
    const custom = getCustomOpportunities();
    return [...custom, ...mockOpportunities];
  });
  const [isLoading, setIsLoading] = useState(true);

  // Fetch dynamic opportunities from MongoDB Atlas backend
  useEffect(() => {
    let isMounted = true;
    castingService
      .getPublicOpportunities()
      .then((data) => {
        if (isMounted && Array.isArray(data) && data.length > 0) {
          setLiveOpportunities(data);
        }
      })
      .catch((err) => console.warn('Live opportunities fetch fallback:', err))
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    const handleUpdate = () => {
      castingService.getPublicOpportunities().then((data) => {
        if (Array.isArray(data) && data.length > 0) setLiveOpportunities(data);
      });
    };
    window.addEventListener('starcast:opportunity-published', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      isMounted = false;
      window.removeEventListener('starcast:opportunity-published', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  // STRICT Filter: Only Published & Open casting calls appear in the public listing
  const allOpportunities = useMemo(() => {
    return liveOpportunities.filter((opp) => {
      const status = (opp.listingStatus || opp.status || '').toLowerCase();
      // Explicitly reject drafts, pending payments, payment failures, pending moderation review, closed, rejected, or archived
      if (
        status === 'draft' ||
        status === 'pending_payment' ||
        status === 'payment_failed' ||
        status === 'pending_review' ||
        status === 'rejected' ||
        status === 'closed' ||
        status === 'expired' ||
        status === 'archived'
      ) {
        return false;
      }
      return status === 'published' || status === 'open';
    });
  }, [liveOpportunities]);

  const filteredAndSortedOpportunities = useMemo(() => {
    const filtered = allOpportunities.filter((opp) => {
      // 1. Search filter: title, company, character, skill, requirements, tags
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        (opp.title && opp.title.toLowerCase().includes(q)) ||
        (opp.productionCompany && opp.productionCompany.toLowerCase().includes(q)) ||
        (opp.description && opp.description.toLowerCase().includes(q)) ||
        (opp.roleDescription && opp.roleDescription.toLowerCase().includes(q)) ||
        (opp.requirementsSummary && opp.requirementsSummary.toLowerCase().includes(q)) ||
        (opp.requirements && opp.requirements.toLowerCase().includes(q)) ||
        (opp.tags && opp.tags.some((t) => t.toLowerCase().includes(q))) ||
        (opp.roles &&
          opp.roles.some(
            (r) =>
              (r.name && r.name.toLowerCase().includes(q)) ||
              (r.character && r.character.toLowerCase().includes(q)) ||
              (r.skills && r.skills.some((s) => s.toLowerCase().includes(q)))
          ));

      // 2. Project type filter
      const categoryText = (
        opp.productionCategory ||
        opp.category ||
        opp.categoryKey ||
        ''
      )
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '');

      const matchesType =
        !selectedProjectType ||
        categoryText.includes(selectedProjectType.replace(/[^a-z0-9]/g, ''));

      // 3. Talent category filter
      const talents = Array.isArray(opp.talentNeeded)
        ? opp.talentNeeded.join(' ').toLowerCase()
        : (opp.talentNeeded || opp.category || '').toLowerCase();

      const matchesTalent =
        !selectedTalentCategory ||
        talents.includes(selectedTalentCategory.toLowerCase());

      // 4. Location & country filter
      const locationText = (opp.location || '').toLowerCase();
      const matchesLocation =
        !selectedLocation || locationText.includes(selectedLocation.toLowerCase());

      // 5. Experience filter
      const expText = (opp.experience || '').toLowerCase();
      const matchesExp =
        !selectedExperience ||
        (selectedExperience === 'freshers' && expText.includes('fresher')) ||
        (selectedExperience === '1+ year' && (expText.includes('1+') || expText.includes('fresher'))) ||
        (selectedExperience === '3+ years' && (expText.includes('3+') || expText.includes('2+'))) ||
        (selectedExperience === '5+ years' && expText.includes('5+'));

      // 6. Language filter
      const langText = (opp.languages || opp.required_languages?.join(' ') || '').toLowerCase();
      const matchesLang =
        !selectedLanguage || langText.includes(selectedLanguage.toLowerCase());

      // 7. Compensation type filter
      const compType = (opp.compensationType || '').toLowerCase();
      const matchesComp =
        !selectedCompensationType ||
        compType.includes(selectedCompensationType.toLowerCase()) ||
        (selectedCompensationType === 'paid' && opp.compensation && opp.compensation !== '0');

      // 8. Application deadline filter
      let matchesDeadline = true;
      if (selectedDeadline) {
        const deadlineDateStr =
          opp.applicationDeadline || opp.deadline || opp.expiresDate;
        if (deadlineDateStr) {
          const deadlineTime = new Date(deadlineDateStr).getTime();
          const now = Date.now();
          if (selectedDeadline === 'active') {
            matchesDeadline = !deadlineTime || deadlineTime >= now;
          } else if (selectedDeadline === 'closing_soon') {
            const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
            matchesDeadline = deadlineTime >= now && deadlineTime <= now + sevenDaysMs;
          }
        }
      }

      return (
        matchesSearch &&
        matchesType &&
        matchesTalent &&
        matchesLocation &&
        matchesExp &&
        matchesLang &&
        matchesComp &&
        matchesDeadline
      );
    });

    // Sorting
    return [...filtered].sort((a, b) => {
      if (sortBy === 'newest') {
        const dateA = new Date(a.postedDate || a.postedTime || a.created_at || 0).getTime();
        const dateB = new Date(b.postedDate || b.postedTime || b.created_at || 0).getTime();
        return dateB - dateA;
      }
      if (sortBy === 'deadline') {
        const dateA = new Date(a.applicationDeadline || a.deadline || '2099-01-01').getTime();
        const dateB = new Date(b.applicationDeadline || b.deadline || '2099-01-01').getTime();
        return dateA - dateB;
      }
      if (sortBy === 'relevant') {
        if (search) {
          const q = search.toLowerCase();
          const aInTitle = a.title?.toLowerCase().includes(q) ? 2 : 0;
          const bInTitle = b.title?.toLowerCase().includes(q) ? 2 : 0;
          return bInTitle - aInTitle;
        }
        if (a.status === 'open' && b.status !== 'open') return -1;
        if (a.status !== 'open' && b.status === 'open') return 1;
        return 0;
      }
      return 0;
    });
  }, [
    allOpportunities,
    search,
    selectedProjectType,
    selectedTalentCategory,
    selectedLocation,
    selectedExperience,
    selectedLanguage,
    selectedCompensationType,
    selectedDeadline,
    sortBy,
  ]);

  const displayedOpportunities = filteredAndSortedOpportunities.slice(0, visibleCount);
  const totalCount = filteredAndSortedOpportunities.length;
  const canLoadMore = visibleCount < totalCount;

  const selectedOpportunity = useMemo(() => {
    if (!displayedOpportunities.length) return null;
    return (
      displayedOpportunities.find((o) => o.id === selectedOppId) ||
      displayedOpportunities[0]
    );
  }, [displayedOpportunities, selectedOppId]);

  return (
    <div className="bg-[#111214] text-neutral-100 min-h-screen pb-20">
      {/* 1. COMPACT HERO HEADER */}
      <section className="bg-[#18191C]/60 border-b border-neutral-800/80 py-4 sm:py-5 text-left">
        <PageContainer>
          <div className="mb-3">
            <BackButton fallback={backFallback} label={backLabel} variant="dark" />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold tracking-widest uppercase text-neutral-400">
                  Casting Directory
                </span>
                <span className="text-neutral-700">•</span>
                <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                  {allOpportunities.length} Active Auditions
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold font-sans text-white tracking-tight">
                Casting Calls &amp; <span className="text-[#FA5A36] font-sans">Auditions</span>
              </h1>
            </div>

            {/* Subtle, minimalist badge */}
            <div className="flex items-center gap-2 self-start sm:self-auto text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 font-medium text-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>100% Certified Productions</span>
              </span>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 2. SEARCH & FILTER CONTROLS */}
      <PageContainer className="pt-5 sm:pt-6 space-y-6">
        <div className="bg-[#18191C]/90 backdrop-blur-xl rounded-3xl p-5 sm:p-6 border border-neutral-800 shadow-xl space-y-5">
          {/* Top Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by title, production company, character, skill, or keyword..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-10 py-3.5 bg-neutral-900 border border-neutral-800 rounded-2xl text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#FA5A36]/20 focus:border-[#FA5A36] transition-all"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search text"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Dedicated Filter Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
            {/* Filter 1: Project Type */}
            <div className="relative">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
                Project Category
              </label>
              <div className="relative">
                <select
                  value={selectedProjectType}
                  onChange={(e) => {
                    setSelectedProjectType(e.target.value);
                    if (e.target.value) {
                      setSearchParams({ category: e.target.value });
                    } else {
                      setSearchParams({});
                    }
                  }}
                  className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-neutral-200 font-medium appearance-none pr-8 focus:outline-none focus:ring-2 focus:ring-[#FA5A36]/20 focus:border-[#FA5A36] cursor-pointer"
                >
                  {projectTypeOptions.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-neutral-900 text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Filter 2: Talent Category */}
            <div className="relative">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
                Talent Category
              </label>
              <div className="relative">
                <select
                  value={selectedTalentCategory}
                  onChange={(e) => setSelectedTalentCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-neutral-200 font-medium appearance-none pr-8 focus:outline-none focus:ring-2 focus:ring-[#FA5A36]/20 focus:border-[#FA5A36] cursor-pointer"
                >
                  {talentCategoryOptions.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-neutral-900 text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Filter 3: Location */}
            <div className="relative">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
                Location &amp; Country
              </label>
              <div className="relative">
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-neutral-200 font-medium appearance-none pr-8 focus:outline-none focus:ring-2 focus:ring-[#FA5A36]/20 focus:border-[#FA5A36] cursor-pointer"
                >
                  {locationOptions.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-neutral-900 text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Filter 4: Experience */}
            <div className="relative">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
                Experience Level
              </label>
              <div className="relative">
                <select
                  value={selectedExperience}
                  onChange={(e) => setSelectedExperience(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-neutral-200 font-medium appearance-none pr-8 focus:outline-none focus:ring-2 focus:ring-[#FA5A36]/20 focus:border-[#FA5A36] cursor-pointer"
                >
                  {experienceOptions.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-neutral-900 text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Filter 5: Language */}
            <div className="relative">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
                Language
              </label>
              <div className="relative">
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-neutral-200 font-medium appearance-none pr-8 focus:outline-none focus:ring-2 focus:ring-[#FA5A36]/20 focus:border-[#FA5A36] cursor-pointer"
                >
                  {languageOptions.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-neutral-900 text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Filter 6: Compensation Type */}
            <div className="relative">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
                Compensation Type
              </label>
              <div className="relative">
                <select
                  value={selectedCompensationType}
                  onChange={(e) => setSelectedCompensationType(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-neutral-200 font-medium appearance-none pr-8 focus:outline-none focus:ring-2 focus:ring-[#FA5A36]/20 focus:border-[#FA5A36] cursor-pointer"
                >
                  {compensationTypeOptions.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-neutral-900 text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Filter 7: Application Deadline */}
            <div className="relative">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
                Application Deadline
              </label>
              <div className="relative">
                <select
                  value={selectedDeadline}
                  onChange={(e) => setSelectedDeadline(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-neutral-200 font-medium appearance-none pr-8 focus:outline-none focus:ring-2 focus:ring-[#FA5A36]/20 focus:border-[#FA5A36] cursor-pointer"
                >
                  {deadlineOptions.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-neutral-900 text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Filter 8: Sorting */}
            <div className="relative">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
                Sort Listings
              </label>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-neutral-200 font-medium appearance-none pr-8 focus:outline-none focus:ring-2 focus:ring-[#FA5A36]/20 focus:border-[#FA5A36] cursor-pointer"
                >
                  <option value="newest" className="bg-neutral-900 text-white">Newest First</option>
                  <option value="relevant" className="bg-neutral-900 text-white">Most Relevant</option>
                  <option value="deadline" className="bg-neutral-900 text-white">Expiring Soonest</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Active Filter Chips & Clear Action */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-neutral-800 text-xs text-left">
              <span className="text-neutral-400 font-medium mr-1">Active Filters:</span>

              {search && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FA5A36]/15 text-[#FA5A36] border border-[#FA5A36]/30 text-xs font-semibold">
                  Search: "{search}"
                  <button onClick={() => setSearch('')} aria-label="Remove search filter">
                    <X className="w-3 h-3 hover:text-white" />
                  </button>
                </span>
              )}

              {selectedProjectType && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FA5A36]/15 text-[#FA5A36] border border-[#FA5A36]/30 text-xs font-semibold">
                  Type: {projectTypeOptions.find((p) => p.value === selectedProjectType)?.label}
                  <button onClick={() => setSelectedProjectType('')} aria-label="Remove type filter">
                    <X className="w-3 h-3 hover:text-white" />
                  </button>
                </span>
              )}

              {selectedTalentCategory && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FA5A36]/15 text-[#FA5A36] border border-[#FA5A36]/30 text-xs font-semibold">
                  Talent: {talentCategoryOptions.find((t) => t.value === selectedTalentCategory)?.label}
                  <button onClick={() => setSelectedTalentCategory('')} aria-label="Remove talent filter">
                    <X className="w-3 h-3 hover:text-white" />
                  </button>
                </span>
              )}

              {selectedLocation && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FA5A36]/15 text-[#FA5A36] border border-[#FA5A36]/30 text-xs font-semibold">
                  Location: {selectedLocation}
                  <button onClick={() => setSelectedLocation('')} aria-label="Remove location filter">
                    <X className="w-3 h-3 hover:text-white" />
                  </button>
                </span>
              )}

              {selectedExperience && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FA5A36]/15 text-[#FA5A36] border border-[#FA5A36]/30 text-xs font-semibold">
                  Experience: {selectedExperience}
                  <button onClick={() => setSelectedExperience('')} aria-label="Remove experience filter">
                    <X className="w-3 h-3 hover:text-white" />
                  </button>
                </span>
              )}

              {selectedLanguage && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FA5A36]/15 text-[#FA5A36] border border-[#FA5A36]/30 text-xs font-semibold">
                  Language: {selectedLanguage}
                  <button onClick={() => setSelectedLanguage('')} aria-label="Remove language filter">
                    <X className="w-3 h-3 hover:text-white" />
                  </button>
                </span>
              )}

              {selectedCompensationType && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FA5A36]/15 text-[#FA5A36] border border-[#FA5A36]/30 text-xs font-semibold">
                  Comp: {selectedCompensationType}
                  <button onClick={() => setSelectedCompensationType('')} aria-label="Remove compensation filter">
                    <X className="w-3 h-3 hover:text-white" />
                  </button>
                </span>
              )}

              {selectedDeadline && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FA5A36]/15 text-[#FA5A36] border border-[#FA5A36]/30 text-xs font-semibold">
                  Deadline: {selectedDeadline}
                  <button onClick={() => setSelectedDeadline('')} aria-label="Remove deadline filter">
                    <X className="w-3 h-3 hover:text-white" />
                  </button>
                </span>
              )}

              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex items-center gap-1 text-xs text-neutral-400 hover:text-[#FA5A36] ml-auto font-medium cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset All Filters</span>
              </button>
            </div>
          )}
        </div>

        {/* 3. LISTINGS RESULTS HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-neutral-400 text-left">
          <div>
            Showing <strong className="text-white font-bold">{displayedOpportunities.length}</strong> of{' '}
            <strong className="text-white font-bold">{totalCount}</strong> published casting call
            {totalCount !== 1 ? 's' : ''}
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            {/* View Mode Switcher (Desktop Split vs Grid) */}
            <div className="hidden lg:inline-flex items-center bg-neutral-900 border border-neutral-800 rounded-xl p-1">
              <button
                type="button"
                onClick={() => setViewMode('split')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                  viewMode === 'split'
                    ? 'bg-[#FA5A36] text-white shadow-xs'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>Split View</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#FA5A36] text-white shadow-xs'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid View</span>
              </button>
            </div>

            <span className="inline-flex items-center gap-1 text-emerald-300 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-800/60 text-[11px] font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Verified &amp; Published Only</span>
            </span>
          </div>
        </div>

        {/* 4. OPPORTUNITIES SPLIT-PANE / GRID / EMPTY STATE */}
        {displayedOpportunities.length === 0 ? (
          <EmptyState
            title="No Matching Casting Calls Found"
            description="Try adjusting your filters, location, or search keywords to discover more production opportunities."
            actionText="Reset All Filters"
            onAction={handleClearFilters}
          />
        ) : viewMode === 'split' ? (
          <>
            {/* Mobile / Tablet fallback grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
              {displayedOpportunities.map((opp) => (
                <OpportunityCard key={opp.id} opportunity={opp} />
              ))}
            </div>

            {/* Desktop Split-Pane Master-Detail View */}
            <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-start text-left">
              {/* Left Master List (5 cols) */}
              <div className="lg:col-span-5 space-y-3">
                {displayedOpportunities.map((opp) => {
                  const isSelected = selectedOpportunity?.id === opp.id;
                  return (
                    <div
                      key={opp.id}
                      onClick={() => setSelectedOppId(opp.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedOppId(opp.id);
                        }
                      }}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer group ${
                        isSelected
                          ? 'bg-[#1F2024] border-[#FA5A36] shadow-lg shadow-[#FA5A36]/10'
                          : 'bg-[#18191C] border-neutral-800 hover:border-neutral-700 hover:bg-[#1B1C20]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-neutral-900 border border-neutral-800 text-[#FA5A36]">
                          {opp.projectType || opp.category || 'Casting Call'}
                        </span>
                        {opp.compensationType && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                            {opp.compensationType}
                          </span>
                        )}
                      </div>

                      <h3
                        className={`text-sm font-bold leading-snug mb-1 transition-colors ${
                          isSelected ? 'text-[#FA5A36]' : 'text-white group-hover:text-[#FA5A36]'
                        }`}
                      >
                        {opp.title}
                      </h3>

                      <p className="text-xs text-neutral-400 font-medium flex items-center gap-1.5 mb-2.5">
                        <Building2 className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                        <span className="truncate">{opp.productionCompany || 'Verified Studio'}</span>
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                      </p>

                      <div className="flex items-center justify-between text-[11px] text-neutral-400 pt-2 border-t border-neutral-800/80">
                        <span className="flex items-center gap-1 truncate">
                          <MapPin className="w-3 h-3 text-[#FA5A36] shrink-0" />
                          <span className="truncate">{opp.location || 'Remote'}</span>
                        </span>
                        {opp.deadline && (
                          <span className="flex items-center gap-1 shrink-0 text-neutral-500">
                            <Calendar className="w-3 h-3" />
                            <span>{opp.deadline}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Sticky Detail Panel (7 cols) */}
              {selectedOpportunity && (
                <div className="lg:col-span-7 lg:sticky lg:top-24 bg-[#18191C] rounded-3xl border border-neutral-800 shadow-2xl overflow-hidden max-h-[calc(100vh-7.5rem)] flex flex-col">
                  {/* Top Header */}
                  <div className="p-6 border-b border-neutral-800 bg-[#1B1C20]/90 space-y-4 shrink-0">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-[#FA5A36]/15 border border-[#FA5A36]/30 text-[#FA5A36] text-[11px] font-bold">
                          {selectedOpportunity.projectType || selectedOpportunity.category || 'Casting Call'}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] font-semibold">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Verified Production
                        </span>
                      </div>
                      {selectedOpportunity.deadline && (
                        <span className="text-xs text-neutral-400 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#FA5A36]" />
                          <span>Deadline: <strong className="text-white">{selectedOpportunity.deadline}</strong></span>
                        </span>
                      )}
                    </div>

                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                        {selectedOpportunity.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-neutral-300 mt-1 flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-[#FA5A36]" />
                        <span className="font-semibold">{selectedOpportunity.productionCompany || 'Verified Production House'}</span>
                        <span className="text-neutral-600">•</span>
                        <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                        <span>{selectedOpportunity.location || 'Remote / Worldwide'}</span>
                      </p>
                    </div>

                    {/* Key Meta Pills + Primary CTA */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        {selectedOpportunity.compensation && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-900 border border-neutral-800 text-emerald-400 font-semibold">
                            <Banknote className="w-3.5 h-3.5" />
                            {selectedOpportunity.compensation}
                          </span>
                        )}
                        {selectedOpportunity.experienceLevel && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 font-medium">
                            <Briefcase className="w-3.5 h-3.5 text-[#FA5A36]" />
                            {selectedOpportunity.experienceLevel}
                          </span>
                        )}
                      </div>

                      <Link
                        to={`/opportunities/${selectedOpportunity.id}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FA5A36] hover:bg-[#E64825] text-white text-xs font-bold rounded-xl shadow-lg shadow-[#FA5A36]/25 active:scale-[0.98] transition-all"
                      >
                        <span>View Full Role &amp; Apply</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Scrollable Detail Body */}
                  <div className="p-6 overflow-y-auto space-y-5 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                        Project &amp; Role Overview
                      </h4>
                      <p className="text-neutral-300 whitespace-pre-line">
                        {selectedOpportunity.description || selectedOpportunity.roleDescription || 'No detailed description provided.'}
                      </p>
                    </div>

                    {(selectedOpportunity.requirementsSummary || selectedOpportunity.requirements) && (
                      <div className="p-4 rounded-2xl bg-neutral-900/70 border border-neutral-800">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                          Requirements &amp; Audition Criteria
                        </h4>
                        <p className="text-xs text-neutral-300 leading-relaxed">
                          {selectedOpportunity.requirementsSummary || selectedOpportunity.requirements}
                        </p>
                      </div>
                    )}

                    {Array.isArray(selectedOpportunity.roles) && selectedOpportunity.roles.length > 0 && (
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2.5">
                          Open Roles ({selectedOpportunity.roles.length})
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {selectedOpportunity.roles.map((r, idx) => (
                            <div key={idx} className="p-3.5 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-1.5">
                              <p className="text-xs font-bold text-white">{r.name || r.character}</p>
                              {r.description && (
                                <p className="text-[11px] text-neutral-400 line-clamp-2">{r.description}</p>
                              )}
                              {Array.isArray(r.skills) && r.skills.length > 0 && (
                                <div className="flex flex-wrap gap-1 pt-1">
                                  {r.skills.slice(0, 4).map((s, sIdx) => (
                                    <span key={sIdx} className="px-2 py-0.5 rounded-md bg-neutral-800 text-neutral-300 text-[10px]">
                                      {s}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {Array.isArray(selectedOpportunity.tags) && selectedOpportunity.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {selectedOpportunity.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-[11px] text-neutral-400"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedOpportunities.map((opp) => (
              <OpportunityCard key={opp.id} opportunity={opp} />
            ))}
          </div>
        )}

        {/* 5. LOAD MORE / PAGINATION */}
        {canLoadMore && (
          <div className="text-center pt-8">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="px-8 py-3 bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700 text-xs font-semibold rounded-full shadow-md active:translate-y-0.5 transition-all cursor-pointer"
            >
              Load More Casting Calls ({totalCount - visibleCount} remaining)
            </button>
          </div>
        )}
      </PageContainer>
    </div>
  );
};

export default OpportunitiesPage;
