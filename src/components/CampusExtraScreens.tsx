import React, { useState } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  ShieldCheck,
  Users,
  Video,
} from 'lucide-react';
import { SAFE_SPOTS } from '../data/mockData';

export function CampusLifeScreen({ onOpenEnroll }: { onOpenEnroll: () => void }) {
  const [selectedSlot, setSelectedSlot] = useState('화 12:15~12:50');

  const posts = [
    {
      id: 'c1',
      dept: '항공기계과 23',
      title: '내일 2교시 끝난 뒤 7호관 앞에서 열역학 요약노트 무료 나눔해요',
      time: '12분 전',
      comments: 6,
      slot: '화 12:15~12:50',
    },
    {
      id: 'c2',
      dept: '컴퓨터정보과 24',
      title: '자바 프로그래밍 교재 7호관 도서관 쪽에서 공동구매 하실 분 구합니다!',
      time: '38분 전',
      comments: 4,
      slot: '수 13:30~14:30',
    },
    {
      id: 'c3',
      dept: '항공운항과 22',
      title: '면접 정장 구두 235mm 오늘 오후 학생회관 CU 앞에서 시착 가능해요',
      time: '1시간 전',
      comments: 3,
      slot: '화 12:15~12:50',
    },
  ];

  return (
    <div className="space-y-4 pb-24 lg:pb-10">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/75 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-extrabold text-slate-900">캠퍼스 생활 · 공강 직거래</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            내 공강 시간표에 딱 맞는 교내 나눔·공동구매·학과 꿀팁 소식
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenEnroll}
          className="min-h-[42px] px-4 rounded-xl bg-[#3B38EC] text-white text-xs sm:text-sm font-bold whitespace-nowrap"
        >
          + 물품·나눔 올리기
        </button>
      </div>

      {/* Free period quick selector */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {['화 12:15~12:50', '수 13:30~14:30', '목 15:00~16:20'].map((slot) => (
          <button
            key={slot}
            type="button"
            onClick={() => setSelectedSlot(slot)}
            className={`min-h-[40px] px-3.5 rounded-full text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              selectedSlot === slot
                ? 'bg-[#3B38EC] text-white'
                : 'bg-white text-slate-700 border border-slate-200/80'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{slot}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-2xl p-4 border border-slate-200/75 shadow-xs space-y-2.5"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#3B38EC] bg-[#EEF0FF] px-2 py-0.5 rounded">
                {post.dept}
              </span>
              <span className="text-slate-400">{post.time}</span>
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
              {post.title}
            </h2>
            <div className="flex items-center justify-between pt-1 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                <Clock className="w-3.5 h-3.5" />
                공강 {post.slot}
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="w-3.5 h-3.5" />
                관심 {post.comments}명
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SafeSpotsScreen({ onBackToMarket }: { onBackToMarket: () => void }) {
  const [selectedId, setSelectedId] = useState<string>(SAFE_SPOTS[0].id);

  return (
    <div className="space-y-4 pb-24 lg:pb-10">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/75 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#3B38EC]" />
            인하공전 안심 직거래 스팟
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            24시간 청원경찰 순찰 및 고화질 CCTV가 운영되는 교내 권장 거래 장소입니다.
          </p>
        </div>
        <button
          type="button"
          onClick={onBackToMarket}
          className="min-h-[42px] px-4 rounded-xl bg-[#EEF0FF] text-[#3B38EC] text-xs sm:text-sm font-bold whitespace-nowrap"
        >
          장터 매물 보러가기
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {SAFE_SPOTS.map((spot) => {
          const isSelected = selectedId === spot.id;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => setSelectedId(spot.id)}
              className={`text-left bg-white rounded-2xl p-4 border transition-all space-y-2.5 ${
                isSelected
                  ? 'border-[#3B38EC] ring-2 ring-[#3B38EC]/15 shadow-xs'
                  : 'border-slate-200/75 hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-9 h-9 rounded-xl bg-[#EEF0FF] text-[#3B38EC] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-slate-900">{spot.name}</h2>
                    <p className="text-xs text-slate-500">{spot.zoneTag}</p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg whitespace-nowrap">
                  {spot.badge}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600">{spot.desc}</p>

              <div className="flex items-center justify-between pt-1 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1 text-[#3B38EC]">
                  <Navigation className="w-3.5 h-3.5" />
                  {spot.walkTime}
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <Video className="w-3.5 h-3.5" />
                  {spot.hours}
                </span>
              </div>

              {isSelected && (
                <div className="pt-1 text-xs font-bold text-[#3B38EC] flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  기본 거래 희망 스팟으로 선택됨
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="bg-emerald-50 border border-emerald-200/80 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-emerald-900">
        <BookOpen className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          야간 시간대나 교외 지역 직거래는 지양하고, 수업 사이 공강 시간에 <strong>7호관 로비</strong>나{' '}
          <strong>학생회관 CU 앞</strong>에서 안전하게 거래하세요.
        </p>
      </div>
    </div>
  );
}
