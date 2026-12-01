import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  HelpCircle,
  LogOut,
  Mail,
  MapPin,
  Package,
  QrCode,
  Shield,
  Star,
  Wrench,
  Zap,
} from 'lucide-react';
import type { Listing } from '../lib/supabase';
import {
  formatKrw,
  formatRelativeTime,
  PRODUCT_IMAGES,
  STUDENT_REVIEWS,
} from '../data/mockData';
import type { VerifiedStudent } from './OnboardingScreen';
import { SafeImage } from './BrandMark';

interface MyInhaScreenProps {
  student: VerifiedStudent;
  myListings: Listing[];
  onSelectListing: (listing: Listing) => void;
  onOpenEnroll: () => void;
  onResetOnboarding: () => void;
}

export function MyInhaScreen({
  student,
  myListings,
  onSelectListing,
  onOpenEnroll,
  onResetOnboarding,
}: MyInhaScreenProps) {
  const [activeTab, setActiveTab] = useState<'sales' | 'purchases' | 'reviews'>('sales');
  const [showGpaTooltip, setShowGpaTooltip] = useState(false);

  const displayedSales = myListings.length > 0 ? myListings : [];

  return (
    <div className="space-y-4 pb-24 lg:pb-12">
      {/* Live Status Line */}
      <div className="flex items-center justify-between text-xs px-1">
        <span className="font-bold text-emerald-700 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5" />
          교내 직거래 실시간 가능
        </span>
        <span className="text-slate-500 flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-[#3B38EC]" />
          7호관 실습동 주변
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Digital ID Card + Manner GPA */}
        <div className="lg:col-span-5 space-y-4">
          {/* Student Digital ID Card */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-[#3B38EC] to-[#6366F1] text-white flex items-center justify-center font-extrabold text-xl shrink-0">
                  {student.name.slice(0, 1)}
                  <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-extrabold text-slate-900">{student.name}</h2>
                    <span className="text-[11px] font-bold text-[#3B38EC] bg-[#EEF0FF] px-2 py-0.5 rounded-md">
                      정회원
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5 truncate">
                    {student.department} · {student.year}
                  </p>
                </div>
              </div>

              <div className="bg-[#F4F6FF] border border-[#3B38EC]/15 rounded-xl px-2.5 py-1.5 text-center shrink-0">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3B38EC]">
                  <CheckCircle2 className="w-3 h-3" />
                  인증완료
                </span>
                <p className="text-[11px] font-bold text-slate-700 font-mono-num mt-0.5">
                  {student.studentId.slice(0, 4)}****
                </p>
              </div>
            </div>

            <div className="bg-[#F6F7FB] rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
              <span className="text-slate-600 font-medium flex items-center gap-1.5 truncate">
                <Mail className="w-3.5 h-3.5 text-[#3B38EC] shrink-0" />
                인하공전 포털 웹메일 인증 완료
              </span>
              <span className="font-bold text-[#3B38EC] shrink-0">@itc.ac.kr</span>
            </div>

            <div className="pt-1 border-t border-slate-100 flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-mono-num tracking-wider flex items-center gap-1.5 text-slate-500">
                <QrCode className="w-3.5 h-3.5" />
                CAMPUS ID SECURE KEY
              </span>
              {/* Minimal SVG barcode visual */}
              <svg width="56" height="16" viewBox="0 0 56 16" fill="none" aria-hidden="true">
                <rect x="0" y="0" width="3" height="16" fill="#64748B" />
                <rect x="5" y="0" width="1.5" height="16" fill="#64748B" />
                <rect x="9" y="0" width="4" height="16" fill="#64748B" />
                <rect x="16" y="0" width="2" height="16" fill="#64748B" />
                <rect x="21" y="0" width="3" height="16" fill="#64748B" />
                <rect x="27" y="0" width="1.5" height="16" fill="#64748B" />
                <rect x="31" y="0" width="4" height="16" fill="#64748B" />
                <rect x="38" y="0" width="2" height="16" fill="#64748B" />
                <rect x="43" y="0" width="3" height="16" fill="#64748B" />
                <rect x="49" y="0" width="2" height="16" fill="#64748B" />
                <rect x="53" y="0" width="3" height="16" fill="#64748B" />
              </svg>
            </div>
          </div>

          {/* Campus Manner GPA Card */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold text-slate-800">캠퍼스 매너학점</h3>
                  <button
                    type="button"
                    onClick={() => setShowGpaTooltip((v) => !v)}
                    aria-label="매너학점 산정 기준"
                    className="text-slate-400 hover:text-slate-700"
                  >
                    <HelpCircle className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-3xl font-extrabold text-slate-900 tabular-nums mt-1">
                  4.38{' '}
                  <span className="text-sm font-semibold text-slate-400">/ 4.50 만점</span>
                </p>
              </div>

              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FF5A36] bg-[#FFF1ED] px-2.5 py-1.5 rounded-xl shrink-0">
                <Award className="w-3.5 h-3.5" />
                모범 장학생 (상위 3%)
              </span>
            </div>

            {showGpaTooltip && (
              <p className="text-xs text-slate-600 bg-[#F6F7FB] p-3 rounded-xl leading-relaxed">
                직거래 시간 약속 준수율, 평균 채팅 응답 속도, 거래 후 학우 평점을 종합해 4.50
                학점 체계로 산정됩니다.
              </p>
            )}

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-600 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-emerald-700" />
                    시간 약속 준수율
                  </span>
                  <span className="text-emerald-700 font-bold tabular-nums">100%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-700 rounded-full w-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-600 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#3B38EC]" />
                    평균 응답 속도
                  </span>
                  <span className="text-[#3B38EC] font-bold tabular-nums">5분 이내 (95%)</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#3B38EC] rounded-full w-[95%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-600 flex items-center gap-1.5">
                    <Package className="w-3.5 h-3.5 text-[#FF5A36]" />
                    물품 상태 설명 일치율
                  </span>
                  <span className="text-[#FF5A36] font-bold tabular-nums">98%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#FF5A36] rounded-full w-[98%]" />
                </div>
              </div>
            </div>
          </div>

          {/* Account Action */}
          <button
            type="button"
            onClick={onResetOnboarding}
            className="w-full min-h-[44px] rounded-2xl bg-white border border-slate-200/80 hover:border-slate-300 text-xs font-semibold text-slate-600 flex items-center justify-center gap-2 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>웹메일(@itc.ac.kr) 재학생 인증 다시 테스트하기</span>
          </button>
        </div>

        {/* Right Column: Activity Badges + Sales/Purchases/Reviews Tabs */}
        <div className="lg:col-span-7 space-y-5">
          {/* Activity Badges */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">캠퍼스 활동 뱃지</h3>
              <span className="text-xs font-bold text-[#3B38EC]">4개 보유</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-white rounded-2xl p-3.5 border border-slate-200/75 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#EEF0FF] text-[#3B38EC] flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">전공책 마스터</p>
                  <p className="text-[11px] text-slate-500">5권 판매 완료</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-3.5 border border-slate-200/75 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#FFF1ED] text-[#FF5A36] flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">10분 칼약속</p>
                  <p className="text-[11px] text-slate-500">10회 연속 준수</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-3.5 border border-slate-200/75 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#EEF0FF] text-[#3B38EC] flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">안전거래 수호자</p>
                  <p className="text-[11px] text-slate-500">CCTV존 이용</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-3.5 border border-slate-200/75 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  <Wrench className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">실습 공구 검증</p>
                  <p className="text-[11px] text-slate-500">항공·기계 공구</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Tabs */}
          <div className="border-b border-slate-200 flex items-center gap-6">
            <button
              type="button"
              onClick={() => setActiveTab('sales')}
              className={`pb-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'sales'
                  ? 'border-[#3B38EC] text-[#3B38EC]'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              판매 내역 <span className="tabular-nums ml-0.5">{displayedSales.length}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('purchases')}
              className={`pb-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'purchases'
                  ? 'border-[#3B38EC] text-[#3B38EC]'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              구매 내역 <span className="tabular-nums ml-0.5">12</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('reviews')}
              className={`pb-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'reviews'
                  ? 'border-[#3B38EC] text-[#3B38EC]'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              학우 안심 후기 <span className="tabular-nums ml-0.5">19</span>
            </button>
          </div>

          {/* Tab Body */}
          {activeTab === 'sales' && (
            <div className="space-y-3">
              {displayedSales.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelectListing(item)}
                  className="bg-white rounded-2xl p-3.5 border border-slate-200/75 shadow-xs hover:border-[#3B38EC]/35 cursor-pointer flex items-center gap-3.5 transition-all"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                    <SafeImage
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] mb-1">
                      <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded">
                        거래가능
                      </span>
                      <span className="text-slate-500 truncate">{item.category}</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 line-clamp-1">{item.title}</h4>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-base font-extrabold text-slate-900 tabular-nums">
                        {formatKrw(item.price_krw)}원
                      </p>
                      <span className="text-[11px] text-slate-400">
                        {item.campus_zone} · {formatRelativeTime(item.created_at)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={onOpenEnroll}
                className="w-full min-h-[44px] rounded-xl bg-[#EEF0FF] hover:bg-[#E2E6FF] text-[#3B38EC] font-bold text-xs sm:text-sm transition-colors"
              >
                + 새 캠퍼스 매물 등록하기
              </button>
            </div>
          )}

          {activeTab === 'purchases' && (
            <div className="space-y-3">
              <div className="bg-white rounded-2xl p-3.5 border border-slate-200/75 flex items-center gap-3.5">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                  <SafeImage
                    src={PRODUCT_IMAGES.tiCalculator}
                    alt="TI 공학용 계산기"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                    거래완료
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 mt-1 truncate">
                    TI 공학용 계산기 + 실리콘 케이스
                  </h4>
                  <p className="text-sm font-extrabold text-slate-900 tabular-nums mt-1">
                    75,000원
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Recent Student Reviews */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-1.5">
                <span>최근 학우 후기</span>
                <span className="text-[#FF5A36] flex items-center gap-0.5 text-sm">
                  <Star className="w-4 h-4 fill-current" />
                  5.0
                </span>
              </h3>
              <button
                type="button"
                onClick={() => setActiveTab('reviews')}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 inline-flex items-center"
              >
                전체보기 <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {STUDENT_REVIEWS.map((review) => (
                <div
                  key={review.id}
                  className="bg-white rounded-2xl p-4 border border-slate-200/75 shadow-xs space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-full bg-[#EEF0FF] text-[#3B38EC] font-bold text-xs flex items-center justify-center shrink-0">
                        {review.initial}
                      </span>
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-slate-900">
                          {review.reviewer}
                        </p>
                        <p className="text-[11px] text-slate-500">{review.location}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-0.5 text-[#FF5A36]">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{review.quote}</p>

                  <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
                    {review.tags.map((tag) => (
                      <span key={tag} className="text-[#3B38EC] bg-[#EEF0FF] px-2 py-0.5 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-center text-[11px] text-slate-500 flex items-center justify-center gap-1 pt-1">
            <Shield className="w-3.5 h-3.5 text-emerald-700" />
            인하공전 학생인증 및 교내 안심 직거래 존 권장 시스템 적용 중
          </p>
        </div>
      </div>
    </div>
  );
}
