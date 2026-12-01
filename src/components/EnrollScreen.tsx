import React, { useState } from 'react';
import {
  ArrowRight,
  Barcode,
  Camera,
  Check,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  Loader2,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import type { NewListingInput } from '../lib/supabase';
import { formatKrw, PRODUCT_IMAGES } from '../data/mockData';
import type { VerifiedStudent } from './OnboardingScreen';
import { SafeImage } from './BrandMark';

interface EnrollScreenProps {
  student: VerifiedStudent;
  onCancel: () => void;
  onSubmitListing: (
    payload: NewListingInput,
    customDescription: string
  ) => Promise<{ ok: boolean; error?: string }>;
}

const ENROLL_CATEGORIES = [
  { id: '전공서적', label: '전공서적', emoji: '📖' },
  { id: '실습도구', label: '실습기자재', emoji: '🔧' },
  { id: '학과잠바', label: '학과잠바/굿즈', emoji: '👕' },
  { id: '자취·원룸', label: '자취·원룸', emoji: '🏠' },
] as const;

const CAMPUS_SPOTS = [
  { name: '7호관 로비', tag: 'CCTV' },
  { name: '종합관 북카페', tag: '1층' },
  { name: '도서관 정문 시계탑', tag: '야외' },
  { name: '후문 스타벅스 앞', tag: '후문' },
] as const;

const URGENCY_BADGES = ['S급', '개정판', '풀세트', '급처', '새상품', '없음'] as const;

const PRESET_PHOTOS = [
  { label: '전공서적', url: PRODUCT_IMAGES.engineeringMath },
  { label: '공학계산기', url: PRODUCT_IMAGES.tiCalculator },
  { label: '정비공구', url: PRODUCT_IMAGES.aviationTools },
  { label: '실습캐리어', url: PRODUCT_IMAGES.aviationBag },
  { label: '커팅매트', url: PRODUCT_IMAGES.cuttingMat },
  { label: '열역학원서', url: PRODUCT_IMAGES.thermodynamics },
];

export function EnrollScreen({ student, onCancel, onSubmitListing }: EnrollScreenProps) {
  const [photos, setPhotos] = useState<string[]>([
    PRODUCT_IMAGES.thermodynamics,
    PRODUCT_IMAGES.engineeringMath,
  ]);
  const [title, setTitle] = useState('[항공경영과] 최신 항공업무개론 4판 (필기 없음, S급)');
  const [category, setCategory] = useState<string>('전공서적');
  const [priceText, setPriceText] = useState('22000');
  const [allowOffer, setAllowOffer] = useState(true);
  const [selectedZones, setSelectedZones] = useState<string[]>(['7호관 로비', '종합관 북카페']);
  const [urgencyBadge, setUrgencyBadge] = useState<string>('S급');
  const [description, setDescription] = useState(
    '수업 때 교재로만 사용해 필기 및 접힘 없는 깨끗한 책입니다. 7호관 로비나 종합관에서 공강시간에 직거래 원해요.'
  );
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const numericPrice = Math.max(0, parseInt(priceText.replace(/[^0-9]/g, ''), 10) || 0);
  const listPrice = 32000;
  const discountRate =
    numericPrice > 0 && numericPrice < listPrice
      ? Math.round((1 - numericPrice / listPrice) * 100)
      : 31;

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(''), 2500);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotos((prev) => [reader.result as string, ...prev].slice(0, 10));
        showToast('사진이 추가되었습니다.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleBarcodeScan = () => {
    setTitle('[항공기계과] 최신 항공기체정비 개론 5판 (필기 없음)');
    setCategory('전공서적');
    setPriceText('24000');
    setUrgencyBadge('개정판');
    setPhotos([PRODUCT_IMAGES.thermodynamics, PRODUCT_IMAGES.engineeringMath]);
    setDescription(
      '바코드 자동 인식 완료! 정가 36,000원 전공 교재이며 내부 필기 및 훼손 없이 깨끗합니다. 7호관 로비에서 공강 시간에 직거래 희망합니다.'
    );
    showToast('교재 ISBN 바코드가 인식되어 정보가 자동 입력되었어요!');
  };

  const handlePolishText = () => {
    setDescription((prev) => {
      const base = prev.trim() || '깨끗하게 사용한 물품입니다.';
      if (base.includes('매너 거래')) return base;
      return `${base}\n직거래 시 실물 상태 꼼꼼히 확인해 보실 수 있으며, 인하공전 CCTV 안심존에서 빠르고 친절하게 거래하겠습니다.`;
    });
    showToast('AI 문장 다듬기가 적용되었습니다.');
  };

  const toggleZone = (zoneName: string) => {
    setSelectedZones((prev) => {
      if (prev.includes(zoneName)) {
        return prev.length > 1 ? prev.filter((z) => z !== zoneName) : prev;
      }
      return [...prev, zoneName];
    });
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('글 제목을 입력해 주세요.');
      return;
    }
    if (numericPrice <= 0) {
      setErrorMsg('판매 가격을 1원 이상 입력해 주세요.');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);

    const payload: NewListingInput = {
      title: title.trim(),
      price_krw: numericPrice,
      category,
      seller_name: `${student.department.replace('공학과', '').replace('학과', '과')} ${student.year} ${student.name}`,
      campus_zone: selectedZones.join(', '),
      urgency_badge: urgencyBadge === '없음' ? null : urgencyBadge,
      image_url: photos[0] || PRODUCT_IMAGES.thermodynamics,
    };

    const result = await onSubmitListing(payload, description.trim());
    setSubmitting(false);

    if (!result.ok && result.error) {
      setErrorMsg(result.error);
    }
  };

  return (
    <div className="pb-28 lg:pb-12">
      {toastMsg && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 whitespace-nowrap">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Top Modal Header */}
      <div className="flex items-center justify-between gap-3 mb-4 bg-white rounded-2xl px-4 py-2.5 border border-slate-200/75 shadow-xs">
        <button
          type="button"
          onClick={onCancel}
          aria-label="닫기"
          className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-700"
        >
          <X className="w-5 h-5" />
        </button>
        <h1 className="text-base sm:text-lg font-extrabold text-slate-900">캠퍼스 물품 등록</h1>
        <button
          type="button"
          onClick={() => handleSubmit()}
          disabled={submitting}
          className="min-h-[40px] px-3 text-sm font-bold text-[#FF5A36] hover:bg-[#FFF1ED] rounded-xl transition-colors disabled:opacity-50"
        >
          {submitting ? '등록중' : '완료'}
        </button>
      </div>

      {/* Verified Banner */}
      <div className="bg-[#EEF0FF] rounded-2xl px-4 py-3 mb-4 flex items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-bold text-[#3B38EC] flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          인하공전 학생 인증 완료
        </span>
        <span className="text-xs font-medium text-slate-600">{student.department} 재학생</span>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column on Desktop: Photos + Barcode + Price */}
        <div className="lg:col-span-5 space-y-4">
          {/* Photo Registration */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/75 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-extrabold text-slate-900">
                사진 등록 <span className="text-xs font-semibold text-[#3B38EC] ml-1">필수</span>
              </p>
              <span className="text-xs text-slate-500">실제 물품 상태를 보여주세요</span>
            </div>

            <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
              <label className="w-20 h-20 rounded-xl bg-[#F4F6FC] hover:bg-[#EBEEFA] border border-dashed border-[#3B38EC]/35 flex flex-col items-center justify-center cursor-pointer shrink-0 transition-colors">
                <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                <Camera className="w-5 h-5 text-[#3B38EC] mb-1" />
                <span className="text-xs font-bold text-[#3B38EC] tabular-nums">
                  {photos.length} / 10
                </span>
              </label>

              {photos.map((url, idx) => (
                <div
                  key={`${url.slice(0, 24)}-${idx}`}
                  className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0"
                >
                  <SafeImage src={url} alt={`상품 사진 ${idx + 1}`} className="w-full h-full object-cover" />
                  {idx === 0 && (
                    <span className="absolute bottom-0 inset-x-0 bg-[#3B38EC]/90 text-white text-[10px] font-bold text-center py-0.5">
                      대표사진
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                    aria-label="사진 삭제"
                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#FF5A36] text-white flex items-center justify-center shadow-xs"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>

            {/* Quick Sample Photo Picker */}
            <div className="pt-1">
              <p className="text-[11px] font-medium text-slate-500 mb-1.5">
                빠른 테스트용 캠퍼스 실물 사진 선택:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_PHOTOS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setPhotos((prev) => [preset.url, ...prev.filter((u) => u !== preset.url)])}
                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-colors ${
                      photos[0] === preset.url
                        ? 'bg-[#EEF0FF] border-[#3B38EC] text-[#3B38EC]'
                        : 'bg-[#F6F7FB] border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Barcode Quick Scan */}
          <div className="bg-[#EEF0FF]/70 rounded-2xl p-4 border border-[#3B38EC]/15 space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#3B38EC] text-white flex items-center justify-center shrink-0">
                <Barcode className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-sm font-bold text-[#2825B8]">
                    학수번호 / 바코드 3초 완성
                  </span>
                  <span className="text-[10px] font-bold text-white bg-[#FF5A36] px-1.5 py-0.5 rounded">
                    인기
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  전공 교재 뒤 바코드를 스캔하면 도서명, 출판사, 정가가 자동 입력됩니다.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleBarcodeScan}
              className="w-full min-h-[44px] rounded-xl bg-white hover:bg-slate-50 border border-[#3B38EC]/20 text-[#3B38EC] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs transition-colors"
            >
              <Camera className="w-4 h-4" />
              <span>교재 바코드 빠른 스캔하기</span>
            </button>
          </div>

          {/* Price Card */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/75 shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="price-input" className="text-sm font-extrabold text-slate-900">
                판매 가격
              </label>
              <span className="text-xs font-semibold text-emerald-700 tabular-nums">
                정가 ₩{formatKrw(listPrice)} 대비 {discountRate}% 할인
              </span>
            </div>

            <div className="flex items-center bg-[#F4F6FC] rounded-xl px-3.5 py-2 border border-slate-200/80 focus-within:border-[#3B38EC]">
              <span className="text-base font-extrabold text-slate-900 mr-1.5">₩</span>
              <input
                id="price-input"
                type="text"
                inputMode="numeric"
                value={numericPrice > 0 ? formatKrw(numericPrice) : ''}
                onChange={(e) => setPriceText(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="22,000"
                className="w-full bg-transparent text-lg font-extrabold text-slate-900 tabular-nums focus:outline-none min-h-[36px]"
              />
              {priceText && (
                <button
                  type="button"
                  onClick={() => setPriceText('')}
                  aria-label="가격 지우기"
                  className="w-7 h-7 rounded-full text-slate-400 hover:text-slate-700 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="bg-[#EEF3FF] rounded-xl p-3 flex items-start gap-2 text-xs">
              <Lightbulb className="w-4 h-4 text-[#3B38EC] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[#3B38EC]">인하공전 전공서적 추천 적정가</p>
                <p className="text-slate-700 mt-0.5 tabular-nums">
                  <strong>₩20,000 ~ ₩24,000</strong> (최근 7일간 8권 거래완료)
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAllowOffer((v) => !v)}
              className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 py-1"
            >
              <span
                className={`w-5 h-5 rounded-md flex items-center justify-center ${
                  allowOffer ? 'bg-[#3B38EC] text-white' : 'border-2 border-slate-300 bg-white'
                }`}
              >
                {allowOffer && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </span>
              <span>가격 제안 받기 허용</span>
            </button>
          </div>
        </div>

        {/* Right Column on Desktop: Title, Category, Zones, Description */}
        <div className="lg:col-span-7 space-y-4">
          {/* Title */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/75 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="title-input" className="text-sm font-extrabold text-slate-900">
                글 제목
              </label>
              <span className="text-xs text-slate-400 tabular-nums">{title.length}/40자</span>
            </div>
            <input
              id="title-input"
              type="text"
              maxLength={40}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="[학과명] 물품명 및 상태 (예: 공업수학 8판, S급)"
              className="w-full min-h-[44px] bg-[#F4F6FC] rounded-xl px-3.5 text-sm font-medium text-slate-900 border border-slate-200/80 focus:border-[#3B38EC] focus:outline-none"
            />
          </div>

          {/* Category + Condition Badge */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/75 shadow-xs space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-extrabold text-slate-900">카테고리 선택</span>
              <span className="text-xs font-semibold text-[#3B38EC]">학과별 추천</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {ENROLL_CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all ${
                      active
                        ? 'bg-[#3B38EC] text-white shadow-xs'
                        : 'bg-[#F4F6FC] text-slate-700 hover:bg-[#EBEEFA]'
                    }`}
                  >
                    <span>{cat.emoji}</span>
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-1 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-700 mb-2">상태 태그 (선택)</p>
              <div className="flex flex-wrap gap-1.5">
                {URGENCY_BADGES.map((badge) => (
                  <button
                    key={badge}
                    type="button"
                    onClick={() => setUrgencyBadge(badge)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      urgencyBadge === badge
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {badge}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Preferred Campus Trade Zones */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/75 shadow-xs space-y-3">
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>캠퍼스 내 선호 거래 장소</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                청원경찰 상주 및 CCTV 녹화 구역으로 안전한 직거래가 가능합니다.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CAMPUS_SPOTS.map((spot) => {
                const selected = selectedZones.includes(spot.name);
                return (
                  <button
                    key={spot.name}
                    type="button"
                    onClick={() => toggleZone(spot.name)}
                    className={`min-h-[46px] px-3.5 py-2 rounded-xl border flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold transition-all ${
                      selected
                        ? 'bg-[#3B38EC] border-[#3B38EC] text-white shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          selected ? 'border-white bg-white text-[#3B38EC]' : 'border-slate-300'
                        }`}
                      >
                        {selected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </span>
                      <span className="truncate">{spot.name}</span>
                    </span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                        selected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {spot.tag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/75 shadow-xs space-y-2.5">
            <div className="flex items-center justify-between">
              <label htmlFor="desc-input" className="text-sm font-extrabold text-slate-900">
                자세한 설명
              </label>
              <span className="text-xs text-slate-400 tabular-nums">{description.length}/1000자</span>
            </div>

            <textarea
              id="desc-input"
              rows={4}
              maxLength={1000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="구매 시기, 사용감, 직거래 가능한 공강 시간을 적어주세요."
              className="w-full bg-[#F4F6FC] rounded-xl p-3.5 text-sm text-slate-800 border border-slate-200/80 focus:border-[#3B38EC] focus:outline-none leading-relaxed resize-none"
            />

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={handlePolishText}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3B38EC] hover:bg-[#EEF0FF] px-2.5 py-1.5 rounded-lg transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI 문장 다듬기</span>
              </button>
              <span className="text-[11px] text-slate-400">학생간 매너 거래를 응원합니다</span>
            </div>
          </div>

          {/* Tip Notice */}
          <div className="bg-[#EEF0FF]/60 rounded-2xl p-3.5 flex items-center gap-2.5 text-xs text-slate-700">
            <GraduationCap className="w-5 h-5 text-[#3B38EC] shrink-0" />
            <p>
              같은 학과 학우에게 판매하면 빠른 거래 성사율{' '}
              <strong className="text-[#3B38EC]">89%</strong>! 안전한 캠퍼스 생활을 함께 만들어요.
            </p>
          </div>

          {errorMsg && (
            <p className="text-xs font-semibold text-red-600 px-1">{errorMsg}</p>
          )}

          {/* Submit CTA */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[52px] rounded-2xl bg-[#FF5A36] hover:bg-[#F04C27] active:scale-[0.99] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#FF5A36]/25 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>인하공전 마켓에 등록하는 중...</span>
              </>
            ) : (
              <>
                <span>인하공전 마켓에 등록하기</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
