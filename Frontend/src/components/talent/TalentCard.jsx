import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Heart,
  Send,
  Star,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react';
import { FALLBACK_TALENT_AVATAR, COUNTRY_FLAGS } from '../../data/mockTalentDirectory';

const getCategoryPillStyle = (category, isFilmStar) => {
  if (isFilmStar || category === 'Film Stars') {
    return 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-black';
  }
  switch (category) {
    case 'Musicians':
      return 'bg-purple-600 text-white font-bold';
    case 'Dancers':
      return 'bg-rose-500 text-white font-bold';
    case 'Graphic Designers':
      return 'bg-sky-600 text-white font-bold';
    case 'Comedians':
      return 'bg-emerald-600 text-white font-bold';
    case 'Singers':
      return 'bg-violet-600 text-white font-bold';
    case 'Actors':
    case 'Actresses':
      return 'bg-indigo-600 text-white font-bold';
    case 'Models':
      return 'bg-pink-600 text-white font-bold';
    default:
      return 'bg-white/95 text-brand-navy font-bold';
  }
};

const TalentCard = ({
  talent,
  isSaved = false,
  onToggleSave,
  onInvite,
}) => {
  const [imgSrc, setImgSrc] = useState(talent.avatar || FALLBACK_TALENT_AVATAR);
  const [imgError, setImgError] = useState(false);

  const handleImageError = () => {
    if (!imgError) {
      setImgError(true);
      setImgSrc(FALLBACK_TALENT_AVATAR);
    }
  };

  const primaryCategory = talent.category || (talent.categories && talent.categories[0]) || 'Performer';
  const skillsToShow = talent.skills ? talent.skills.slice(0, 3) : [];
  const remainingSkillsCount = talent.skills && talent.skills.length > 3 ? talent.skills.length - 3 : 0;

  // Resolve country flag emoji
  const countryFlag =
    COUNTRY_FLAGS[talent.country] ||
    (talent.country?.toLowerCase().includes('india') ? 'Ã°Å¸â€¡Â®Ã°Å¸â€¡Â³' : '') ||
    (talent.country?.toLowerCase().includes('uk') || talent.location?.toLowerCase().includes('uk') ? 'Ã°Å¸â€¡Â¬Ã°Å¸â€¡Â§' : '') ||
    (talent.country?.toLowerCase().includes('france') || talent.location?.toLowerCase().includes('paris') ? 'Ã°Å¸â€¡Â«Ã°Å¸â€¡Â·' : '') ||
    (talent.country?.toLowerCase().includes('germany') || talent.location?.toLowerCase().includes('berlin') ? 'Ã°Å¸â€¡Â©Ã°Å¸â€¡Âª' : '') ||
    (talent.country?.toLowerCase().includes('italy') || talent.location?.toLowerCase().includes('rome') ? 'Ã°Å¸â€¡Â®Ã°Å¸â€¡Â¹' : '') ||
    (talent.country?.toLowerCase().includes('spain') || talent.location?.toLowerCase().includes('madrid') ? 'Ã°Å¸â€¡ÂªÃ°Å¸â€¡Â¸' : '') ||
    (talent.country?.toLowerCase().includes('ireland') || talent.location?.toLowerCase().includes('dublin') ? 'Ã°Å¸â€¡Â®Ã°Å¸â€¡Âª' : '') ||
    (talent.country?.toLowerCase().includes('sweden') || talent.location?.toLowerCase().includes('stockholm') ? 'Ã°Å¸â€¡Â¸Ã°Å¸â€¡Âª' : '') ||
    '';

  return (
    <div className="group bg-[#111821] rounded-3xl border border-neutral-800 hover:border-[#A3E635]/40 shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden text-left relative text-neutral-100">
      {/* Top Image & Header */}
      <div className="relative aspect-4/3 w-full bg-neutral-900 overflow-hidden">
        <img
          src={imgSrc}
          alt={talent.fullName}
          onError={handleImageError}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Gradient Overlay for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-auto">
          {/* Category & Star Badges */}
          <div className="flex flex-wrap items-center gap-1.5 max-w-[80%]">
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] shadow-xs backdrop-blur-md ${getCategoryPillStyle(primaryCategory, talent.isFilmStar)}`}>
              {primaryCategory}
            </span>

            {talent.isFilmStar && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400 text-amber-950 text-[10px] font-extrabold shadow-xs tracking-wider uppercase border border-amber-300">
                <Star className="w-2.5 h-2.5 fill-amber-950 text-amber-950" />
                <span>{talent.country === 'India' ? 'Indian Star' : 'Film Star'}</span>
              </span>
            )}
          </div>

          {/* Save Heart Button */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleSave?.(talent);
            }}
            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all shadow-xs shrink-0 cursor-pointer hover:scale-105 active:scale-90 ${
              isSaved
                ? 'bg-[#A3E635] text-neutral-950 shadow-md'
                : 'bg-black/50 text-neutral-300 hover:text-white hover:bg-black/70 border border-white/20'
            }`}
            title={isSaved ? 'Saved to Roster' : 'Save Talent'}
            aria-label={isSaved ? 'Remove from saved talent' : 'Save talent to roster'}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Bottom Banner inside Image: Name & Location */}
        <div className="absolute bottom-3 left-3 right-3 text-white pointer-events-none">
          <div className="flex items-center gap-1.5">
            <h3 className="text-base sm:text-lg font-bold font-sans text-white tracking-tight drop-shadow-sm truncate">
              {talent.fullName}
            </h3>
            {talent.verificationStatus === 'verified' && (
              <span className="shrink-0 text-[#A3E635]" title="StageLink Verified Artist">
                <CheckCircle2 className="w-4 h-4 fill-white text-[#A3E635]" />
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-neutral-300 mt-0.5 font-medium">
            <MapPin className="w-3 h-3 text-[#A3E635] shrink-0" />
            <span className="truncate flex items-center gap-1">
              {countryFlag && <span className="text-xs">{countryFlag}</span>}
              <span>{talent.city && talent.country ? `${talent.city}, ${talent.country}` : talent.location}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3.5">
        {/* Availability Status Badge & Experience */}
        <div className="flex items-center justify-between text-xs gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/60 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="truncate max-w-[140px]">{talent.availabilityStatus || talent.availability || 'Available'}</span>
          </span>

          <span className="text-[11px] font-bold text-neutral-300 bg-neutral-800 px-2.5 py-0.5 rounded-lg border border-neutral-700 shrink-0">
            {talent.experienceYears || (talent.yearsOfExperience ? `${talent.yearsOfExperience}+ Yrs` : 'Experienced')}
          </span>
        </div>

        {/* Professional Bio */}
        <p className="text-xs text-neutral-400 leading-relaxed line-clamp-2 font-medium">
          {talent.bio || talent.headline || 'Passionate artist available for auditions, commercials, and productions.'}
        </p>

        {/* Relevant Skills */}
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {skillsToShow.map((skill, index) => (
            <span
              key={index}
              className="px-2.5 py-0.5 rounded-full bg-neutral-800/90 border border-neutral-700/80 text-[10px] font-semibold text-neutral-300 shadow-2xs"
            >
              {skill}
            </span>
          ))}
          {remainingSkillsCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-[#A3E635]/10 text-[10px] font-bold text-[#A3E635] border border-[#A3E635]/30">
              +{remainingSkillsCount}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="pt-2 border-t border-neutral-800 flex items-center gap-2">
          {/* View Profile Button */}
          <Link
            to={`/talent/${talent.id}`}
            className="flex-1 py-2 px-3 rounded-full border border-neutral-700 hover:border-neutral-500 bg-neutral-800/80 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold text-center transition-all shadow-2xs active:translate-y-0.5"
          >
            View Profile
          </Link>

          {/* Save / Saved Button */}
          <button
            type="button"
            onClick={() => onToggleSave?.(talent)}
            className={`py-2 px-3 rounded-full text-xs font-semibold transition-all flex items-center justify-center gap-1.5 border shadow-2xs active:translate-y-0.5 shrink-0 cursor-pointer ${
              isSaved
                ? 'bg-[#A3E635]/20 border-[#A3E635] text-[#A3E635] shadow-xs'
                : 'bg-neutral-800/80 border-neutral-700 text-neutral-300 hover:border-[#A3E635] hover:text-[#A3E635]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
            <span>{isSaved ? 'Saved' : 'Save'}</span>
          </button>

          {/* Quick Invite Button */}
          {onInvite && (
            <button
              type="button"
              onClick={() => onInvite(talent)}
              className="p-2 rounded-full bg-[#A3E635] text-neutral-950 hover:bg-[#84CC16] transition-all shadow-md active:translate-y-0.5 cursor-pointer"
              title="Invite to Casting Call"
              aria-label={`Invite ${talent.fullName} to audition`}
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TalentCard;
