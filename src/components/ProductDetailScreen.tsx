import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  Flame,
  Heart,
  Lock,
  MapPin,
  MessageCircle,
  MoreVertical,
  Navigation,
  Share2,
  ShieldCheck,
  Star,
  UserCheck,
  X,
} from 'lucide-react';
import type { Listing } from '../lib/supabase';
import {
  formatKrw,
  formatRelativeTime,
  LISTING_EXTRA_MAP,
  SAFE_SPOTS,
} from '../data/mockData';
import { SafeImage } from './BrandMark';

interface ProductDetailScreenProps {
  listing: Listing;
  isLiked: boolean;
  customDescription?: string;
  onToggleLike: (id: string) => void;
  onBack: () => void;
  onStartChat: (listing: Listing, selectedSpotName: string) => void;
}

export function ProductDetailScreen({
  listing,
  isLiked,
  customDescription,
  onToggleLike,
  onBack,
  onStartChat,
}: ProductDetailScreenProps) {
  const extra = LISTING_EXTRA_MAP[listing.id];
  const [selectedSpotId, setSelectedSpotId] = useState<string>(SAFE_SPOTS[0].id);
  const [activeSlide, setActiveSlide] = useState(0);
  const [showEscrowModal, setShowEscrowModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('외부 메신저/선입금 유도');
  const [toastMsg, setToastMsg] = useState('');

  const selectedSpot = SAFE_SPOTS.find((s) => s.id === selectedSpotId) || SAFE_SPOTS[0];
  const originalPrice = extra?.originalPrice ?? Math.round(listing.price_krw * 1.9);
  const discountPct = Math.max(10, Math.round((1 - listing.price_krw / originalPrice) * 100));

  const description =
    customDescription ||
    extra?.description ||
    `${listing.seller_name} 학우가 직접 올린 ${listing.category} 매물입니다.\n인하공전 ${listing.campus_zone} 인근에서 공강 시간에 맞춰 상태 직접 확인 후 안전하게 직거래 가능합니다.\n구매 전 채팅으로 편하게 문의 주세요!`;

  const specs = extra?.specs ?? [
    '인하공전 재학생 검증',
    '실물 상태 확인 후 결제',
    '교내 CCTV 안심존 거래',
    '당일/공강 직거래 가능',
  ];

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(''), 2600);
  };

  return (
    <div className="pb-28 lg:pb-12">
      {toastMsg && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 whitespace-nowrap">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Top Sub-bar */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-bold text-slate-800 hover:text-[#3B38EC] pr-3 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>목록으로</span>
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(window.location.href).catch(() => {});
              showToast('상품 링크가 복사되었어요!');
            }}
            aria-label="공유하기"
            className="w-11 h-11 rounded-xl hover:bg-white border border-transparent hover:border-slate-200 flex items-center justify-center text-slate-700"
          >
            <Share2 className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setShowReportModal(true)}
            aria-label="신고 및 더보기"
            className="w-11 h-11 rounded-xl hover:bg-white border border-transparent hover:border-slate-200 flex items-center justify-center text-slate-700"
          >
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Responsive 2-Column Layout on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Image Gallery + Safe Zone Map */}
        <div className="lg:col-span-6 space-y-5">
          {/* Product Gallery */}
          <div className="relative rounded-3xl overflow-hidden bg-slate-200 aspect-[4/3] border border-slate-200/70 shadow-xs">
            <SafeImage
              src={listing.image_url}
              alt={listing.title}
              fallbackTitle={listing.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/30 backdrop-blur-xs px-2.5 py-1 rounded-full">
              {[0, 1, 2, 3].map((dot) => (
                <button
                  key={dot}
                  type="button"
                  onClick={() => setActiveSlide(dot)}
                  aria-label={`이미지 ${dot + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    activeSlide === dot ? 'w-5 bg-white' : 'w-1.5 bg-white/55'
                  }`}
                />
              ))}
            </div>
            <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-xs text-white text-xs font-semibold px-2.5 py-1 rounded-lg tabular-nums">
              {activeSlide + 1} / 4
            </span>
          </div>

          {/* Seller Strip */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/75 shadow-xs flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-12 h-12 rounded-full bg-[#EEF0FF] text-[#3B38EC] flex items-center justify-center shrink-0 font-extrabold text-base">
                {listing.seller_name.slice(0, 1)}
                <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#3B38EC] text-white flex items-center justify-center border-2 border-white">
                  <CheckCircle2 className="w-3 h-3" />
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-bold text-slate-900 truncate">
                  {listing.seller_name}
                </p>
                <p className="text-xs text-[#3B38EC] font-semibold flex items-center gap-1 mt-0.5 truncate">
                  <UserCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>인증 재학생 · 인하공전 정회원</span>
                </p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <p className="text-sm font-extrabold text-slate-900 tabular-nums">
                <span className="text-[#3B38EC] mr-1">A+</span>
                {extra?.sellerGpa ?? '4.38'}
                <span className="text-xs font-medium text-slate-400"> / 4.50</span>
              </p>
              <div className="flex items-center justify-end gap-0.5 text-[#FF5A36] my-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3 h-3 fill-current" />
                ))}
              </div>
              <p className="text-[11px] text-slate-500 tabular-nums">
                거래 {extra?.sellerTrades ?? 18}회 · 준수율 100%
              </p>
            </div>
          </div>

          {/* Desktop-only Inline Price & CTA Card */}
          <div className="hidden lg:flex bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleLike(listing.id)}
                aria-label="찜하기"
                className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors ${
                  isLiked
                    ? 'bg-[#FFF1ED] border-[#FF5A36]/30 text-[#FF5A36]'
                    : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-[#FF5A36]'
                }`}
              >
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
              </button>
              <div>
                <p className="text-2xl font-extrabold text-slate-900 tabular-nums">
                  ₩{formatKrw(listing.price_krw)}
                </p>
                <p className="text-xs text-slate-500 tabular-nums">
                  <span className="text-emerald-700 font-bold">{discountPct}% 정가절약</span> · 정가{' '}
                  {formatKrw(originalPrice)}원
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowEscrowModal(true)}
              className="min-h-[48px] px-6 rounded-xl bg-[#FF5A36] hover:bg-[#F04C27] active:scale-[0.98] text-white font-bold text-sm shadow-md shadow-[#FF5A36]/20 flex items-center gap-2 transition-all whitespace-nowrap"
            >
              <Lock className="w-4 h-4" />
              <span>캠퍼스 안심 예약 및 에스크로</span>
            </button>
          </div>
        </div>

        {/* Right Column: Title, Description, Safe Zone Selector */}
        <div className="lg:col-span-6 space-y-4">
          {/* Title & Meta Block */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/75 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span className="text-[#3B38EC] bg-[#EEF0FF] px-2.5 py-1 rounded-md">
                {listing.category}
              </span>
              <span className="text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                안심에스크로 가능
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
              {listing.title}
            </h1>

            <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
              <span className="inline-flex items-center gap-1 text-[#3B38EC] font-medium">
                <MapPin className="w-3.5 h-3.5" />
                {listing.campus_zone}
              </span>
              <span aria-hidden="true">·</span>
              <span>{formatRelativeTime(listing.created_at)}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                {extra?.views ?? 42}
              </span>
            </div>

            {/* Demand Notice */}
            <div className="bg-[#FFF4F0] border border-[#FF5A36]/15 rounded-xl p-3 flex items-start gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#FF5A36] text-white flex items-center justify-center shrink-0">
                <Flame className="w-4 h-4" />
              </span>
              <div className="text-xs">
                <p className="font-bold text-[#C83717]">
                  지금 같은 학과 학우 {extra?.watchingCount ?? 4}명이 이 상품을 보고 있어요!
                </p>
                <p className="text-slate-600 mt-0.5">
                  개강·실습 시즌 전공 필수품으로 빠른 거래가 예상됩니다
                </p>
              </div>
            </div>
          </div>

          {/* Description Card */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/75 shadow-xs space-y-3.5">
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-1.5">
              <span>상품 상세 설명</span>
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{description}</p>

            <div className="grid grid-cols-2 gap-2 pt-1">
              {specs.map((spec) => (
                <div
                  key={spec}
                  className="bg-[#F6F7FB] rounded-xl px-3 py-2 text-xs font-medium text-slate-700 flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span className="truncate">{spec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Campus Safe Trade Zone Map & Radio Selector */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/75 shadow-xs space-y-3.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#3B38EC]" />
                  <span>캠퍼스 안심 직거래 구역</span>
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  인하공전 캠퍼스 내 청원경찰 상주 및 고화질 보안카메라가 설치된 검증된 안심존입니다.
                </p>
              </div>
              <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0">
                CCTV 24H 상시 모니터링
              </span>
            </div>

            {/* Interactive SVG Mini Campus Map */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 bg-[#EDF4FF] h-40">
              <svg
                viewBox="0 0 400 160"
                className="w-full h-full"
                aria-label="인하공전 캠퍼스 안심 거래 지도"
              >
                <rect width="400" height="160" fill="#EDF3FF" />
                <path d="M0 55 H400 M0 115 H400 M120 0 V160 M280 0 V160" stroke="#DCE6FA" strokeWidth="8" />
                <rect x="35" y="18" width="75" height="32" rx="6" fill="#DCE4F7" />
                <rect x="150" y="18" width="95" height="34" rx="6" fill="#D4DFFA" />
                <rect x="295" y="22" width="75" height="30" rx="6" fill="#DCE4F7" />
                <rect x="45" y="72" width="65" height="35" rx="6" fill="#D4F0E5" />
                <rect x="165" y="70" width="85" height="36" rx="6" fill="#DCE4F7" />
                <circle cx="195" cy="48" r="24" fill="#3B38EC" fillOpacity="0.14" />
                <circle cx="195" cy="48" r="6" fill="#3B38EC" />
                <circle cx="88" cy="108" r="5" fill="#FF5A36" />
                <circle cx="300" cy="76" r="5" fill="#FF5A36" />
              </svg>

              {/* Map Callout Labels */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-[#3B38EC] text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-sm whitespace-nowrap">
                ● 7호관 로비 (추천)
              </div>
              <div className="absolute top-12 right-5 bg-white/95 text-slate-800 text-[11px] font-semibold px-2 py-0.5 rounded-md shadow-xs border border-slate-200/80">
                정문 승강장
              </div>
              <div className="absolute bottom-9 left-4 bg-white/95 text-slate-800 text-[11px] font-semibold px-2 py-0.5 rounded-md shadow-xs border border-slate-200/80">
                학생회관 CU
              </div>
              <div className="absolute bottom-2.5 left-3 bg-white/95 text-slate-700 text-[11px] font-semibold px-2.5 py-1 rounded-lg shadow-xs flex items-center gap-1 border border-slate-200/70">
                <Navigation className="w-3 h-3 text-emerald-600" />
                <span>내 현재 위치에서 도보 3분 (190m)</span>
              </div>
            </div>

            {/* Selectable Safe Spots */}
            <div className="space-y-2">
              {SAFE_SPOTS.slice(0, 3).map((spot) => {
                const selected = selectedSpotId === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedSpotId(spot.id)}
                    className={`w-full text-left rounded-2xl p-3.5 border transition-all flex items-center justify-between gap-3 ${
                      selected
                        ? 'bg-[#F5F7FF] border-[#3B38EC] ring-1 ring-[#3B38EC]/20'
                        : 'bg-white border-slate-200/80 hover:border-slate-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900">{spot.name}</span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            spot.id === 'spot-7'
                              ? 'bg-[#3B38EC] text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {spot.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">{spot.desc}</p>
                    </div>

                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        selected ? 'border-[#3B38EC]' : 'border-slate-300'
                      }`}
                    >
                      {selected && <span className="w-2.5 h-2.5 rounded-full bg-[#3B38EC]" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="bg-emerald-50 border border-emerald-200/70 rounded-xl p-3 text-xs text-emerald-900 leading-relaxed flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>
                <strong>인하공전 안심보장:</strong> 24시간 청원경찰 순찰 및 CCTV 녹화 구역 내에서
                에스크로 결제 시 물품 확인 후 정산됩니다.
              </span>
            </div>
          </div>

          {/* Report Row */}
          <div className="bg-slate-100/80 rounded-xl px-4 py-2.5 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-slate-400" />
              불합리한 거래 유도 및 외부 메신저 요구 신고
            </span>
            <button
              type="button"
              onClick={() => setShowReportModal(true)}
              className="text-[#3B38EC] font-semibold hover:underline"
            >
              신고하기
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onToggleLike(listing.id)}
            aria-label="관심 매물 등록"
            className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-colors ${
              isLiked
                ? 'bg-[#FFF1ED] border-[#FF5A36]/30 text-[#FF5A36]'
                : 'bg-slate-50 border-slate-200 text-slate-500'
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
          </button>
          <div>
            <p className="text-lg font-extrabold text-slate-900 tabular-nums leading-tight">
              ₩{formatKrw(listing.price_krw)}
            </p>
            <p className="text-[11px] font-semibold text-emerald-700 tabular-nums">
              {discountPct}% 정가절약
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowEscrowModal(true)}
          className="flex-1 min-h-[48px] rounded-xl bg-[#FF5A36] hover:bg-[#F04C27] active:scale-[0.98] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#FF5A36]/25 flex items-center justify-center gap-1.5 px-3 whitespace-nowrap"
        >
          <Lock className="w-4 h-4 shrink-0" />
          <span>캠퍼스 안심 예약 및 에스크로</span>
        </button>
      </div>

      {/* Escrow & Direct Trade Confirmation Modal */}
      {showEscrowModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">캠퍼스 안심 예약 확인</h3>
              <button
                type="button"
                onClick={() => setShowEscrowModal(false)}
                className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="bg-[#F6F7FB] rounded-2xl p-3.5 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">선택 매물</span>
                <span className="font-bold text-slate-900 truncate max-w-[210px]">{listing.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">에스크로 예치 금액</span>
                <span className="font-extrabold text-[#3B38EC] tabular-nums">
                  {formatKrw(listing.price_krw)}원
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">희망 안심존</span>
                <span className="font-bold text-emerald-700">{selectedSpot.name}</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              직거래 현장에서 물품 상태를 확인하고 <strong>인수 확정</strong>을 누르기 전까지 대금이
              안전하게 보호됩니다. 바로 1:1 채팅에서 공강 시간을 맞춰보세요!
            </p>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setShowEscrowModal(false)}
                className="min-h-[46px] rounded-xl bg-slate-100 text-slate-700 font-bold text-sm"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowEscrowModal(false);
                  onStartChat(listing, selectedSpot.name);
                }}
                className="min-h-[46px] rounded-xl bg-[#3B38EC] text-white font-bold text-sm flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>채팅으로 약속 잡기</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">안전거래 위반 신고</h3>
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <div className="space-y-2">
              {['외부 메신저/선입금 유도', '허위/과장 매물 의심', '비매너 언행'].map((reason) => (
                <button
                  key={reason}
                  type="button"
                  onClick={() => setReportReason(reason)}
                  className={`w-full text-left px-3.5 py-3 rounded-xl text-xs font-semibold border ${
                    reportReason === reason
                      ? 'bg-[#EEF0FF] border-[#3B38EC] text-[#3B38EC]'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {reason}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setShowReportModal(false);
                showToast('신고가 접수되었습니다. 안전거래팀이 확인합니다.');
              }}
              className="w-full min-h-[46px] rounded-xl bg-[#FF5A36] text-white font-bold text-sm"
            >
              신고 접수하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
