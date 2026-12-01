import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  Bell,
  Calendar,
  CheckCircle2,
  Lock,
  MapPin,
  Mic,
  Navigation,
  Plus,
  ShieldCheck,
  Video,
  X,
} from 'lucide-react';
import type { Listing } from '../lib/supabase';
import {
  type ChatMessage,
  formatKrw,
  INITIAL_CHAT_MESSAGES,
  PRODUCT_IMAGES,
} from '../data/mockData';
import { SafeImage } from './BrandMark';

interface ChatScreenProps {
  activeListing: Listing | null;
  preferredSpot?: string;
  onBack: () => void;
}

const QUICK_REPLIES = [
  '📍 지금 7호관 도착했어요',
  '⏰ 5분 정도 늦을 것 같아요',
  '📸 현 위치 공유하기',
];

const TIME_SLOTS = [
  '11월 26일 (화) 12:20 (점심시간)',
  '11월 26일 (화) 15:10 (공강시간)',
  '11월 27일 (수) 13:30 (수업 직후)',
];

const SPOT_OPTIONS = [
  '7호관 1층 로비 경비실 앞',
  '학생회관 1층 무인택배함',
  '도서관 정문 시계탑 광장',
];

export function ChatScreen({ activeListing, preferredSpot, onBack }: ChatScreenProps) {
  const listingTitle = activeListing?.title ?? '항공정비 실습 공구 세트';
  const listingPrice = activeListing?.price_krw ?? 45000;
  const listingImg = activeListing?.image_url ?? PRODUCT_IMAGES.aviationTools;
  const sellerName = activeListing?.seller_name ?? '정비마스터';

  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('11월 26일 (화) 12:20 (점심시간)');
  const [appointmentSpot, setAppointmentSpot] = useState(
    preferredSpot || '7호관 1층 로비 경비실 앞'
  );
  const [alarmOn, setAlarmOn] = useState(true);
  const [showReschedule, setShowReschedule] = useState(false);
  const [showMapToast, setShowMapToast] = useState('');
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (preferredSpot) {
      setAppointmentSpot(preferredSpot);
    }
  }, [preferredSpot]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages.length]);

  const showToast = (msg: string) => {
    setShowMapToast(msg);
    window.setTimeout(() => setShowMapToast(''), 2500);
  };

  const sendMessage = (rawText: string) => {
    const text = rawText.trim();
    if (!text) return;

    const nowLabel = '방금 전';
    const userMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: 'me',
      text,
      time: nowLabel,
      read: true,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    window.setTimeout(() => {
      const reply: ChatMessage = {
        id: `m-reply-${Date.now()}`,
        sender: 'other',
        text: text.includes('도착')
          ? '저도 지금 엘리베이터 타고 1층 로비로 내려가고 있습니다! 곧 뵐게요 😊'
          : '확인했습니다 학우님! 약속 시간 맞춰서 7호관 경비실 앞에서 뵙겠습니다.',
        time: '방금 전',
      };
      setMessages((prev) => [...prev, reply]);
    }, 650);
  };

  const handleOneClickSchedule = () => {
    setAppointmentTime('11월 26일 (화) 12:20 (점심시간)');
    setAppointmentSpot('7호관 1층 로비 경비실 앞');
    showToast('공강 시간표 기준으로 직거래 약속이 확정되었어요!');
  };

  return (
    <div className="pb-24 lg:pb-10">
      {showMapToast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 whitespace-nowrap">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{showMapToast}</span>
        </div>
      )}

      {/* Top Chat Header */}
      <div className="bg-white rounded-2xl px-3.5 py-2.5 border border-slate-200/75 shadow-xs flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="뒤로 가기"
            className="w-10 h-10 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-700 shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
            1:1 안심 채팅 및 공강 스케줄
          </h1>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3B38EC] bg-[#EEF0FF] px-2.5 py-1.5 rounded-full whitespace-nowrap shrink-0">
          <Lock className="w-3 h-3" />
          에스크로 안심
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Context Column (Product + Timetable Auto Match + Confirmed Card on Desktop) */}
        <div className="lg:col-span-5 space-y-3.5">
          {/* Active Product Context */}
          <div className="bg-white rounded-2xl p-3.5 border border-slate-200/75 shadow-xs flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                <SafeImage src={listingImg} alt={listingTitle} className="w-full h-full object-cover" />
                <span className="absolute bottom-0 inset-x-0 bg-slate-900/75 text-white text-[9px] font-bold text-center py-0.5">
                  실습용
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-[10px] font-bold text-[#3B38EC] bg-[#EEF0FF] px-1.5 py-0.5 rounded shrink-0">
                    항공기계과
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                    {listingTitle}
                  </p>
                </div>
                <p className="text-base font-extrabold text-slate-900 tabular-nums">
                  {formatKrw(listingPrice)}
                  <span className="text-xs font-medium text-slate-500 ml-0.5">원</span>
                </p>
              </div>
            </div>

            <span className="text-[11px] font-bold text-[#FF5A36] bg-[#FFF1ED] border border-[#FF5A36]/20 px-2.5 py-1 rounded-full whitespace-nowrap shrink-0">
              거래 확정
            </span>
          </div>

          {/* Timetable Match Card */}
          <div className="bg-[#EEF1FF] rounded-2xl p-4 border border-[#3B38EC]/15 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs sm:text-sm font-extrabold text-[#2825B8] flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                <span>양측 시간표 공강 분석 완료</span>
              </p>
              <span className="text-[10px] font-bold text-white bg-[#3B38EC] px-2 py-0.5 rounded-full whitespace-nowrap">
                AI 자동 매칭
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              두 분 모두{' '}
              <strong className="text-slate-900">화요일 12:15 ~ 12:50 (점심시간)</strong>{' '}
              <strong className="text-[#3B38EC]">7호관 앞</strong> 이동 동선이 완벽히 일치합니다!
            </p>

            <button
              type="button"
              onClick={handleOneClickSchedule}
              className="w-full min-h-[44px] rounded-xl bg-[#3B38EC] hover:bg-[#312ECB] active:scale-[0.99] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>이 시간으로 직거래 약속 잡기 (원클릭)</span>
            </button>
          </div>

          {/* Confirmed Appointment Card */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-emerald-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                직거래 약속 확정됨
              </span>
              <span className="text-[11px] font-bold text-white bg-emerald-800 px-2.5 py-1 rounded-full tabular-nums">
                D-1일 2시간 남음
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <Calendar className="w-4 h-4 text-[#3B38EC] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] text-slate-400">일시</p>
                  <p className="text-sm font-bold text-slate-900">{appointmentTime}</p>
                </div>
              </div>

              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#FF5A36] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] text-slate-400">장소</p>
                    <p className="text-sm font-bold text-slate-900">{appointmentSpot}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded shrink-0">
                  <Video className="w-3 h-3" />
                  CCTV 안심존
                </span>
              </div>
            </div>

            {/* Mini Location Preview */}
            <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-[#DAE2F4] via-[#CBD4E8] to-[#9AA5BD] h-24 p-3 flex items-end justify-between">
              <span className="text-xs font-bold text-white drop-shadow-xs flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                인하공전 7호관 메인 로비
              </span>
              <button
                type="button"
                onClick={() => showToast('인하공전 7호관 1층 로비 도보 길안내를 시작합니다.')}
                className="bg-slate-800/75 hover:bg-slate-900 text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1"
              >
                <Navigation className="w-3 h-3" />
                길안내
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setShowReschedule(true)}
                className="min-h-[40px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
              >
                약속 변경 요청
              </button>
              <button
                type="button"
                onClick={() => {
                  setAlarmOn((v) => !v);
                  showToast(!alarmOn ? '거래 10분 전 푸시 알림이 켜졌어요.' : '10분 전 알림이 꺼졌어요.');
                }}
                className={`min-h-[40px] rounded-xl font-bold text-xs flex items-center justify-center gap-1 transition-colors ${
                  alarmOn
                    ? 'bg-[#EEF0FF] text-[#3B38EC]'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                <Bell className="w-3.5 h-3.5" />
                <span>10분 전 알림 {alarmOn ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Live Message Stream & Composer */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 shadow-xs flex flex-col overflow-hidden min-h-[460px] max-h-[680px]">
          {/* Safety Banner */}
          <div className="bg-[#F6F7FB] border-b border-slate-100 px-4 py-2.5 text-center">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              인하공전 캠퍼스 안전존 거래 중 · 학생증 인증 완료
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#FAFBFD]">
            {messages.map((msg) =>
              msg.sender === 'other' ? (
                <div key={msg.id} className="flex items-start gap-2.5 max-w-[88%]">
                  <div className="w-8 h-8 rounded-full bg-[#EEF0FF] text-[#3B38EC] font-bold text-xs flex items-center justify-center shrink-0 mt-1">
                    {sellerName.slice(0, 1)}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-800">{sellerName}</span>
                      <span className="text-[10px] font-semibold text-[#3B38EC] bg-[#EEF0FF] px-1.5 py-0.5 rounded">
                        항공기계과 22학번
                      </span>
                    </div>
                    <div className="flex items-end gap-1.5">
                      <div className="bg-white border border-slate-200/80 text-slate-800 text-xs sm:text-sm leading-relaxed px-3.5 py-2.5 rounded-2xl rounded-tl-sm shadow-xs">
                        {msg.text}
                      </div>
                      <span className="text-[10px] text-slate-400 whitespace-nowrap shrink-0">
                        {msg.time}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="flex items-end justify-end gap-1.5">
                  <div className="text-right text-[10px] text-slate-400 shrink-0 leading-tight">
                    {msg.read && <span className="block text-[#3B38EC] font-semibold">읽음</span>}
                    <span>{msg.time}</span>
                  </div>
                  <div className="max-w-[78%] bg-[#3B38EC] text-white text-xs sm:text-sm leading-relaxed px-3.5 py-2.5 rounded-2xl rounded-tr-sm shadow-xs">
                    {msg.text}
                  </div>
                </div>
              )
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick Reply Chips */}
          <div className="px-3.5 pt-2.5 pb-1.5 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {QUICK_REPLIES.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendMessage(chip)}
                className="min-h-[34px] px-3 py-1 rounded-full bg-[#F4F6FC] hover:bg-[#EEF0FF] text-slate-700 hover:text-[#3B38EC] border border-slate-200/70 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Message Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(inputText);
            }}
            className="p-3 bg-white flex items-center gap-2"
          >
            <button
              type="button"
              onClick={() => setShowReschedule(true)}
              aria-label="약속 일정 제안"
              className="w-10 h-10 rounded-full bg-[#EEF0FF] text-[#3B38EC] flex items-center justify-center shrink-0 hover:bg-[#E2E6FF]"
            >
              <Plus className="w-5 h-5" />
            </button>

            <div className="flex-1 flex items-center bg-[#F4F6FC] rounded-full px-3.5 border border-slate-200/70 focus-within:border-[#3B38EC]">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="메시지 보내기..."
                className="w-full min-h-[42px] bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => showToast('음성 메시지 입력이 준비되었습니다.')}
                aria-label="음성 입력"
                className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-600"
              >
                <Mic className="w-4 h-4" />
              </button>
            </div>

            <button
              type="submit"
              aria-label="메시지 전송"
              className="w-10 h-10 rounded-full bg-[#3B38EC] hover:bg-[#312ECB] active:scale-95 text-white flex items-center justify-center shrink-0 shadow-sm transition-all"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>

      {/* Reschedule Modal */}
      {showReschedule && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">직거래 시간·장소 변경</h3>
              <button
                type="button"
                onClick={() => setShowReschedule(false)}
                className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-700">공강 시간 선택</p>
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setAppointmentTime(slot)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold border ${
                    appointmentTime === slot
                      ? 'bg-[#EEF0FF] border-[#3B38EC] text-[#3B38EC]'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-700">안심 직거래 장소</p>
              {SPOT_OPTIONS.map((spot) => (
                <button
                  key={spot}
                  type="button"
                  onClick={() => setAppointmentSpot(spot)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold border ${
                    appointmentSpot === spot
                      ? 'bg-emerald-50 border-emerald-600 text-emerald-800'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {spot}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setShowReschedule(false);
                showToast('변경된 직거래 일정이 전송되었습니다.');
              }}
              className="w-full min-h-[46px] rounded-xl bg-[#3B38EC] text-white font-bold text-sm"
            >
              변경된 약속 확정하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
