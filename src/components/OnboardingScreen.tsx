import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  CreditCard,
  Lock,
  Mail,
  MapPin,
  RefreshCw,
  Send,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';

export interface VerifiedStudent {
  studentId: string;
  name: string;
  department: string;
  year: string;
  email: string;
}

interface OnboardingScreenProps {
  onComplete: (student: VerifiedStudent) => void;
}

const DEPARTMENTS = [
  '항공기계공학과',
  '항공운항과',
  '항공경영과',
  '컴퓨터정보과',
  '기계설계공학과',
  '실내건축디자인과',
];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [authTab, setAuthTab] = useState<'webmail' | 'ocr'>('webmail');
  const [studentId, setStudentId] = useState('20221408');
  const [otpDigits, setOtpDigits] = useState<string[]>(['4', '8', '2', '', '', '']);
  const [codeSent, setCodeSent] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(177); // 02:57
  const [agreed, setAgreed] = useState(true);
  const [showTerms, setShowTerms] = useState(false);
  const [ocrUploaded, setOcrUploaded] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (!codeSent || secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [codeSent, secondsLeft]);

  const formattedTime = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(
    secondsLeft % 60
  ).padStart(2, '0')}`;

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(''), 2800);
  };

  const handleSendCode = () => {
    if (!studentId.trim() || studentId.trim().length < 6) {
      setErrorMsg('학번 8자리를 정확히 입력해 주세요. (예: 20241234)');
      return;
    }
    setErrorMsg('');
    setCodeSent(true);
    setSecondsLeft(180);
    setOtpDigits(['4', '8', '2', '9', '1', '0']);
    showToast(`${studentId}@itc.ac.kr 로 인증번호 [482910]을 발송했어요.`);
  };

  const handleOtpChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = clean;
    setOtpDigits(next);
    setErrorMsg('');
    if (clean && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = () => {
    if (!agreed) {
      setErrorMsg('학과 및 학번 정보 자동 연동 동의가 필요합니다.');
      return;
    }

    const cleanId = studentId.trim() || '20221408';

    if (authTab === 'webmail') {
      const filled = otpDigits.join('');
      if (filled.length < 6) {
        // Fill remaining demo digits if user clicks CTA quickly, or require 6 digits
        setOtpDigits(['4', '8', '2', '9', '1', '0']);
      }
    }

    const deptIdx = parseInt(cleanId.slice(-1) || '0', 10) % DEPARTMENTS.length;
    const yearPrefix = cleanId.slice(2, 4) || '22';

    onComplete({
      studentId: cleanId,
      name: '김인하',
      department: DEPARTMENTS[deptIdx] || '항공기계공학과',
      year: `${yearPrefix}학번`,
      email: `${cleanId}@itc.ac.kr`,
    });
  };

  const isOtpComplete = otpDigits.every((d) => d.length === 1);

  return (
    <div className="min-h-screen bg-[#F6F7FB] flex items-center justify-center p-4 sm:p-6 lg:p-10">
      {toastMsg && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 whitespace-nowrap">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Campus Trust Showcase (Visible prominently on Desktop, header on Mobile) */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="relative inline-block mb-4">
            <BrandMark size={64} />
            <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center border-2 border-[#F6F7FB] shadow-xs">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </span>
          </div>

          <p className="text-xs font-semibold text-[#3B38EC] bg-[#EEF0FF] px-3 py-1 rounded-lg mb-3">
            인하공업전문대학 전용 마켓
          </p>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-2">
            인하공전 마켓
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-sm">
            오직 인하공전 학우들만 모인{' '}
            <span className="font-bold text-[#3B38EC]">100% 안심 캠퍼스</span> 직거래 장터
          </p>

          {/* Security Box */}
          <div className="mt-5 w-full bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs text-left flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#EEF0FF] text-[#3B38EC] flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-bold text-slate-900">외부인 출입 절대 불가</span>
                <span className="text-[11px] font-semibold text-[#FF5A36] bg-[#FFF1ED] px-1.5 py-0.5 rounded">
                  보안 인증
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                인하공전 포털 웹메일(<span className="text-[#3B38EC] font-medium">@itc.ac.kr</span>) 및
                모바일 학생증 소지자 전용 안심 거래 구역입니다.
              </p>
            </div>
          </div>

          {/* Desktop Extra Campus Proof */}
          <div className="hidden lg:block mt-6 w-full space-y-3">
            <p className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#3B38EC]" />
              현재 <span className="font-bold text-[#3B38EC] tabular-nums">4,820명</span>의 재학생이
              인증을 완료했습니다.
            </p>
            <div className="flex flex-wrap gap-2">
              {['항공운항과 실습동 앞', '학생회관 CU 로비', '7호관 잔디밭'].map((zone) => (
                <span
                  key={zone}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 bg-white border border-slate-200/80 px-2.5 py-1.5 rounded-lg"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#3B38EC]" />
                  {zone}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Interactive Auth Card */}
        <div className="lg:col-span-7 w-full max-w-md mx-auto lg:max-w-none space-y-3.5">
          {/* Segmented Method Tabs */}
          <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-[#EBEEFA] rounded-2xl">
            <button
              type="button"
              onClick={() => setAuthTab('webmail')}
              className={`min-h-[44px] rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all whitespace-nowrap ${
                authTab === 'webmail'
                  ? 'bg-white text-[#3B38EC] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Mail className="w-4 h-4" />
              웹메일 인증
            </button>
            <button
              type="button"
              onClick={() => setAuthTab('ocr')}
              className={`min-h-[44px] rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all whitespace-nowrap ${
                authTab === 'ocr'
                  ? 'bg-white text-[#3B38EC] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              모바일 학생증 OCR
            </button>
          </div>

          {authTab === 'webmail' ? (
            <>
              {/* Account Card */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/70 shadow-xs space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="student-id-input" className="text-sm font-bold text-slate-900">
                    인하공전 웹메일 계정 <span className="text-[#FF5A36]">*</span>
                  </label>
                  <span className="text-xs font-medium text-[#3B38EC] flex items-center gap-1 whitespace-nowrap">
                    <Lock className="w-3 h-3" /> 학번 도메인 고정
                  </span>
                </div>

                <div className="flex items-center bg-[#F4F6FC] rounded-xl px-3.5 py-2 border border-slate-200/80 focus-within:border-[#3B38EC] focus-within:ring-2 focus-within:ring-[#3B38EC]/15 transition-all">
                  <input
                    id="student-id-input"
                    type="text"
                    inputMode="numeric"
                    maxLength={10}
                    value={studentId}
                    onChange={(e) => {
                      setStudentId(e.target.value.replace(/[^0-9]/g, ''));
                      setErrorMsg('');
                    }}
                    placeholder="학번 입력 (예: 20241234)"
                    className="w-full bg-transparent text-sm sm:text-base font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none tabular-nums min-h-[36px]"
                  />
                  <span className="shrink-0 text-xs sm:text-sm font-semibold text-[#3B38EC] bg-[#E8EBFF] px-2.5 py-1.5 rounded-lg">
                    @itc.ac.kr
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleSendCode}
                  className="w-full min-h-[44px] rounded-xl bg-[#EEF0FF] hover:bg-[#E2E6FF] active:scale-[0.99] text-[#3B38EC] font-bold text-sm flex items-center justify-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4" />
                  {codeSent ? '인증번호 다시 발송' : '인증번호 발송'}
                </button>
              </div>

              {/* 6-Digit OTP Card */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/70 shadow-xs space-y-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">인증번호 6자리</h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      포털 메일함으로 전송된 코드를 입력하세요
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FF5A36] bg-[#FFF1ED] px-2.5 py-1 rounded-lg font-mono-num shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                    {formattedTime}
                  </span>
                </div>

                <div className="grid grid-cols-6 gap-2">
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        inputRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      aria-label={`인증번호 ${idx + 1}번째 자리`}
                      placeholder="•"
                      className={`h-12 sm:h-14 w-full rounded-xl text-center text-lg sm:text-xl font-bold font-mono-num border transition-all focus:outline-none ${
                        digit
                          ? 'bg-[#EEF0FF] border-[#3B38EC]/30 text-[#3B38EC]'
                          : 'bg-[#F4F6FC] border-slate-200/70 text-slate-900 focus:border-[#3B38EC]'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs pt-0.5">
                  <button
                    type="button"
                    onClick={handleSendCode}
                    className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 font-medium py-1"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    메일이 안 오나요? <span className="underline">재발송</span>
                  </button>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      isOtpComplete ? 'text-emerald-600' : 'text-emerald-700'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isOtpComplete ? '인증코드 입력됨' : '수신대기중'}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-slate-900">모바일 학생증 스캔 인증</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    인하공전 스마트캠퍼스 앱 학생증 캡처를 올려주세요
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#3B38EC] bg-[#EEF0FF] px-2 py-1 rounded">
                  자동 OCR
                </span>
              </div>

              <label className="block border-2 border-dashed border-slate-200 hover:border-[#3B38EC] rounded-2xl p-6 text-center cursor-pointer bg-[#F6F7FB] transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={() => {
                    setOcrUploaded(true);
                    showToast('모바일 학생증 OCR 인식이 완료되었습니다.');
                  }}
                />
                {ocrUploaded ? (
                  <div className="space-y-1.5">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                    <p className="text-sm font-bold text-slate-900">
                      김인하 · 항공기계공학과 (22학번) 인식 완료
                    </p>
                    <p className="text-xs text-slate-500">다른 이미지로 다시 업로드하려면 클릭</p>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <Upload className="w-8 h-8 text-[#3B38EC] mx-auto" />
                    <p className="text-sm font-semibold text-slate-800">
                      학생증 이미지 선택 또는 드래그
                    </p>
                    <p className="text-xs text-slate-500">학번·학과 정보만 추출 후 즉시 파기됩니다</p>
                  </div>
                )}
              </label>

              {!ocrUploaded && (
                <button
                  type="button"
                  onClick={() => {
                    setOcrUploaded(true);
                    showToast('샘플 학생증 OCR 검증 완료!');
                  }}
                  className="w-full min-h-[44px] rounded-xl bg-[#EEF0FF] text-[#3B38EC] font-bold text-xs sm:text-sm hover:bg-[#E2E6FF] transition-colors"
                >
                  샘플 모바일 학생증으로 바로 테스트하기
                </button>
              )}
            </div>
          )}

          {/* Consent Checkbox Row */}
          <div className="bg-white rounded-2xl px-4 py-3 border border-slate-200/70 shadow-xs flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setAgreed(!agreed);
                setErrorMsg('');
              }}
              className="flex items-center gap-3 text-left min-h-[44px] flex-1"
            >
              <span
                className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors shrink-0 ${
                  agreed ? 'bg-[#3B38EC] text-white' : 'border-2 border-slate-300 bg-white'
                }`}
              >
                {agreed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-800">
                학과 및 학번 정보 자동 연동에 동의합니다{' '}
                <span className="text-[#FF5A36] font-bold">(필수)</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => setShowTerms(true)}
              aria-label="약관 상세 보기"
              className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-slate-700"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {errorMsg && (
            <p className="text-xs font-semibold text-red-600 px-1">{errorMsg}</p>
          )}

          {/* Primary Coral CTA */}
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full min-h-[52px] rounded-2xl bg-[#FF5A36] hover:bg-[#F04C27] active:scale-[0.99] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#FF5A36]/25 flex items-center justify-center gap-2 transition-all"
          >
            <span>인하공전 재학생 인증하고 시작하기</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Mobile Social Proof Footer */}
          <div className="lg:hidden pt-1 text-center space-y-2.5">
            <p className="text-xs text-slate-500 flex items-center justify-center gap-1">
              <Lock className="w-3.5 h-3.5 text-[#3B38EC]" />
              현재 <span className="font-bold text-[#3B38EC] tabular-nums">4,820명</span>의 재학생이
              인증을 완료했습니다.
            </p>
            <div className="flex flex-wrap justify-center gap-1.5">
              {['항공운항과 실습동 앞', '학생회관 CU 로비', '7호관 잔디밭'].map((zone) => (
                <span
                  key={zone}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 bg-white border border-slate-200/80 px-2.5 py-1 rounded-lg"
                >
                  <MapPin className="w-3 h-3 text-[#3B38EC]" />
                  {zone}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Terms Modal */}
      {showTerms && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">재학생 인증 및 정보 연동 안내</h3>
              <button
                type="button"
                onClick={() => setShowTerms(false)}
                className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <div className="text-xs text-slate-600 space-y-2 leading-relaxed bg-[#F6F7FB] p-3.5 rounded-xl">
              <p>1. 학번(@itc.ac.kr)과 학과 정보는 교내 재학생 여부 확인 및 매너학점 산정에만 활용됩니다.</p>
              <p>2. 외부인 접근 차단을 위해 프로필에는 이름 대신 닉네임과 학과/학번 일부만 표시됩니다.</p>
              <p>3. 직거래 시 7호관 로비 등 교내 CCTV 안심존 이용을 권장합니다.</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAgreed(true);
                setShowTerms(false);
              }}
              className="w-full min-h-[44px] rounded-xl bg-[#3B38EC] text-white font-bold text-sm"
            >
              확인 및 동의
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
