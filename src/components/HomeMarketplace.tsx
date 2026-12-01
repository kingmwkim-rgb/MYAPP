import React, { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  ChevronDown,
  GraduationCap,
  Heart,
  MessageCircle,
  Navigation,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import type { Listing } from '../lib/supabase';
import {
  CAMPUS_ZONES,
  CATEGORIES,
  formatKrw,
  formatRelativeTime,
  LISTING_EXTRA_MAP,
} from '../data/mockData';
import { SafeImage } from './BrandMark';

interface HomeMarketplaceProps {
  listings: Listing[];
  loading: boolean;
  likedIds: string[];
  onToggleLike: (id: string) => void;
  onSelectListing: (listing: Listing) => void;
  onOpenEnroll: () => void;
  onOpenSafeSpots: () => void;
}

type SortOption = 'recommended' | 'latest' | 'price_asc' | 'price_desc';

const SORT_LABELS: Record<SortOption, string> = {
  recommended: '추천순',
  latest: '최신순',
  price_asc: '낮은가격순',
  price_desc: '높은가격순',
};

export function HomeMarketplace({
  listings,
  loading,
  likedIds,
  onToggleLike,
  onSelectListing,
  onOpenEnroll,
  onOpenSafeSpots,
}: HomeMarketplaceProps) {
  const [selectedCampus, setSelectedCampus] = useState<'인하공전 캠퍼스' | '송도 항공융합캠퍼스'>(
    '인하공전 캠퍼스'
  );
  const [showCampusMenu, setShowCampusMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeZone, setActiveZone] = useState<string>('전체보기');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('latest');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = listings.filter((item) => {
      if (activeCategory && item.category !== activeCategory) {
        return false;
      }
      if (activeZone !== '전체보기') {
        const zone = item.campus_zone || '';
        if (activeZone === '7호관/종합관') {
          if (!zone.includes('7호관') && !zone.includes('종합관')) return false;
        } else if (activeZone === '도서관 광장') {
          if (!zone.includes('도서관')) return false;
        } else if (activeZone === '후문/정문') {
          if (!zone.includes('후문') && !zone.includes('정문')) return false;
        } else if (activeZone === '학생회관') {
          if (!zone.includes('학생회관')) return false;
        }
      }
      if (q) {
        const hay = `${item.title} ${item.category} ${item.seller_name} ${item.campus_zone}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.price_krw - b.price_krw;
      if (sortBy === 'price_desc') return b.price_krw - a.price_krw;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  }, [listings, activeCategory, activeZone, searchQuery, sortBy]);

  return (
    <div className="space-y-4 pb-24 lg:pb-10">
      {/* Top Location & Verified Student Strip */}
      <div className="flex items-center justify-between gap-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowCampusMenu((v) => !v)}
            className="min-h-[40px] inline-flex items-center gap-1.5 bg-[#E8ECFF] hover:bg-[#DDE3FF] text-[#2825B8] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
          >
            <Navigation className="w-3.5 h-3.5 fill-current" />
            <span>{selectedCampus}</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

          {showCampusMenu && (
            <div className="absolute left-0 mt-1.5 w-52 bg-white rounded-2xl shadow-lg border border-slate-200/80 p-1.5 z-30">
              {(['인하공전 캠퍼스', '송도 항공융합캠퍼스'] as const).map((campus) => (
                <button
                  key={campus}
                  type="button"
                  onClick={() => {
                    setSelectedCampus(campus);
                    setShowCampusMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    selectedCampus === campus
                      ? 'bg-[#EEF0FF] text-[#3B38EC]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {campus}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200/80 text-[#3B38EC] px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>인증 학생 전용</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-2 bg-white rounded-2xl px-3.5 py-1.5 border border-slate-200/80 shadow-xs focus-within:border-[#3B38EC] transition-colors">
        <Search className="w-4 h-4 text-slate-400 shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="전공서적, 계산기, 과잠 검색"
          className="w-full min-h-[40px] bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="text-xs font-semibold text-slate-400 hover:text-slate-700 px-2 py-1 whitespace-nowrap"
          >
            지우기
          </button>
        )}
        <button
          type="button"
          onClick={() => setShowSortMenu((v) => !v)}
          aria-label="필터 및 정렬"
          className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-600 shrink-0"
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Live Campus Activity Ticker */}
      <div className="bg-[#EEF1FF] border border-[#3B38EC]/10 rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#FF5A36] shrink-0" aria-hidden="true" />
          <p className="text-slate-700 truncate">
            <span className="font-bold text-[#3B38EC]">항공운항과</span> 학우가{' '}
            <span className="font-bold text-slate-900">7호관 로비</span>에서 거래를 완료했어요
          </p>
        </div>
        <span className="text-[11px] font-medium text-slate-500 whitespace-nowrap shrink-0">
          방금 전
        </span>
      </div>

      {/* Campus Zone Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
        {CAMPUS_ZONES.map((zone) => {
          const isActive = activeZone === zone;
          return (
            <button
              key={zone}
              type="button"
              onClick={() => setActiveZone(zone)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all ${
                isActive
                  ? 'bg-[#3B38EC] text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200/80 hover:border-slate-300'
              }`}
            >
              {zone === '7호관/종합관' && '📍 '}
              {zone === '도서관 광장' && '📖 '}
              {zone === '후문/정문' && '🚌 '}
              {zone === '학생회관' && '🏪 '}
              {zone}
            </button>
          );
        })}
      </div>

      {/* Category 4-Column Quick Grid */}
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(isSelected ? null : cat.id)}
              className={`rounded-2xl p-2.5 sm:p-3.5 text-center transition-all flex flex-col items-center justify-center min-h-[92px] border ${
                isSelected
                  ? 'bg-[#EEF0FF] border-[#3B38EC] shadow-xs'
                  : 'bg-white border-slate-200/70 hover:border-slate-300'
              }`}
            >
              <span className="w-10 h-10 rounded-xl bg-[#F4F6FC] flex items-center justify-center text-lg mb-1.5">
                {cat.emoji}
              </span>
              <span className="text-xs sm:text-sm font-bold text-slate-900 whitespace-nowrap">
                {cat.label}
              </span>
              <span className="text-[10px] sm:text-xs text-slate-500 mt-0.5 whitespace-nowrap">
                {cat.sub}
              </span>
            </button>
          );
        })}
      </div>

      {/* Feed Header & Sort */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            실시간 인하공전 매물
          </h2>
          <span className="text-xs font-bold text-[#3B38EC] tabular-nums">
            {filteredListings.length}건
          </span>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setShowSortMenu((v) => !v)}
            className="min-h-[36px] inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#3B38EC] hover:bg-[#EEF0FF] px-2.5 py-1 rounded-lg transition-colors whitespace-nowrap"
          >
            <span>{SORT_LABELS[sortBy]}</span>
            <ArrowUpDown className="w-3.5 h-3.5" />
          </button>

          {showSortMenu && (
            <div className="absolute right-0 mt-1 w-36 bg-white rounded-2xl shadow-lg border border-slate-200/80 p-1.5 z-30">
              {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setSortBy(key);
                    setShowSortMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold ${
                    sortBy === key ? 'bg-[#EEF0FF] text-[#3B38EC]' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {SORT_LABELS[key]}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Listings Grid */}
      {loading && listings.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {[1, 2, 3, 4].map((skeleton) => (
            <div
              key={skeleton}
              className="bg-white rounded-2xl p-3.5 border border-slate-200/60 flex gap-3.5 animate-pulse"
            >
              <div className="w-24 h-24 rounded-xl bg-slate-200 shrink-0" />
              <div className="flex-1 space-y-2.5 py-1">
                <div className="h-3 bg-slate-200 rounded w-1/2" />
                <div className="h-4 bg-slate-200 rounded w-5/6" />
                <div className="h-4 bg-slate-200 rounded w-1/3" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredListings.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-slate-200/70 space-y-3">
          <p className="text-sm font-bold text-slate-800">조건에 맞는 캠퍼스 매물이 아직 없어요</p>
          <p className="text-xs text-slate-500">
            다른 구역을 선택하거나 첫 번째 매물을 등록해 보세요!
          </p>
          <div className="flex justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setActiveCategory(null);
                setActiveZone('전체보기');
                setSearchQuery('');
              }}
              className="min-h-[40px] px-4 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
            >
              필터 초기화
            </button>
            <button
              type="button"
              onClick={onOpenEnroll}
              className="min-h-[40px] px-4 rounded-xl bg-[#FF5A36] text-white text-xs font-bold"
            >
              + 물품 등록하기
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredListings.map((item) => {
            const extra = LISTING_EXTRA_MAP[item.id];
            const isLiked = likedIds.includes(item.id);
            const likeCount = (extra?.likes ?? 3) + (isLiked ? 1 : 0);
            const chatCount = extra?.chats ?? 1;

            return (
              <article
                key={item.id}
                onClick={() => onSelectListing(item)}
                className="group bg-white hover:border-[#3B38EC]/35 rounded-2xl p-3 sm:p-3.5 border border-slate-200/75 shadow-xs transition-all cursor-pointer flex gap-3.5 items-stretch"
              >
                {/* Thumbnail */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                  <SafeImage
                    src={item.image_url}
                    alt={item.title}
                    fallbackTitle={item.category}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                  {item.urgency_badge && (
                    <span className="absolute top-1.5 left-1.5 bg-slate-900/75 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                      {item.urgency_badge}
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 truncate mb-1">
                      <span className="text-[#3B38EC] font-semibold truncate">{item.seller_name}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-700 font-semibold truncate">{item.campus_zone}</span>
                    </div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex items-end justify-between gap-2 pt-2">
                    <p className="text-base sm:text-lg font-extrabold text-slate-900 tabular-nums">
                      {formatKrw(item.price_krw)}
                      <span className="text-xs font-semibold text-slate-700 ml-0.5">원</span>
                    </p>

                    <div className="flex items-center gap-2.5 text-[11px] text-slate-500 tabular-nums shrink-0">
                      <span>{formatRelativeTime(item.created_at)}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleLike(item.id);
                        }}
                        aria-label="관심 매물 토글"
                        className={`inline-flex items-center gap-0.5 py-1 px-1 rounded transition-colors ${
                          isLiked ? 'text-[#FF5A36] font-bold' : 'text-slate-500 hover:text-[#FF5A36]'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                        <span>{likeCount}</span>
                      </button>
                      <span className="inline-flex items-center gap-0.5">
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{chatCount}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Safe Direct Trade Banner */}
      <div className="bg-[#EEF1FF] rounded-2xl p-4 border border-[#3B38EC]/15 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#3B38EC] text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-slate-900 truncate">인하공전 안심 직거래 수칙</p>
            <p className="text-xs text-slate-600 truncate">교내 지정 스팟에서 낮 시간에 만나세요!</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenSafeSpots}
          className="min-h-[40px] px-3.5 rounded-xl bg-white text-[#3B38EC] font-bold text-xs shadow-xs border border-[#3B38EC]/15 hover:bg-slate-50 whitespace-nowrap shrink-0"
        >
          스팟보기
        </button>
      </div>

      {/* Floating Write Button on Mobile */}
      <button
        type="button"
        onClick={onOpenEnroll}
        className="lg:hidden fixed right-4 bottom-20 z-30 min-h-[48px] px-5 rounded-full bg-[#FF5A36] hover:bg-[#F04C27] active:scale-[0.97] text-white font-bold text-sm shadow-lg shadow-[#FF5A36]/30 flex items-center gap-1.5 transition-all"
      >
        <Plus className="w-4 h-4 stroke-[2.75]" />
        <span>글쓰기</span>
      </button>
    </div>
  );
}
