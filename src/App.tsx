import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Compass,
  Home,
  MessageSquare,
  Plus,
  Store,
  User,
} from 'lucide-react';
import { supabase, type Listing, type NewListingInput } from './lib/supabase';
import { INITIAL_LISTINGS } from './data/mockData';
import { BrandMark } from './components/BrandMark';
import { OnboardingScreen, type VerifiedStudent } from './components/OnboardingScreen';
import { HomeMarketplace } from './components/HomeMarketplace';
import { ProductDetailScreen } from './components/ProductDetailScreen';
import { EnrollScreen } from './components/EnrollScreen';
import { ChatScreen } from './components/ChatScreen';
import { MyInhaScreen } from './components/MyInhaScreen';
import { CampusLifeScreen, SafeSpotsScreen } from './components/CampusExtraScreens';

type ScreenId = 'home' | 'campus' | 'spots' | 'chat' | 'my' | 'detail' | 'enroll';

const STORAGE_STUDENT_KEY = 'inhatc_verified_student_v1';

export default function App() {
  const [verifiedStudent, setVerifiedStudent] = useState<VerifiedStudent | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_STUDENT_KEY);
      return raw ? (JSON.parse(raw) as VerifiedStudent) : null;
    } catch {
      return null;
    }
  });

  const [screen, setScreen] = useState<ScreenId>('home');
  const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
  const [loadingListings, setLoadingListings] = useState<boolean>(true);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [chatListing, setChatListing] = useState<Listing | null>(null);
  const [chatPreferredSpot, setChatPreferredSpot] = useState<string | undefined>(undefined);
  const [likedIds, setLikedIds] = useState<string[]>(['seed-1']);
  const [customDescriptions, setCustomDescriptions] = useState<Record<string, string>>({});
  const [showNotifications, setShowNotifications] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(''), 3200);
  }, []);

  const mergeWithSeedListings = useCallback((remoteRows: Listing[]): Listing[] => {
    const seen = new Set<string>();
    const combined: Listing[] = [];
    for (const row of remoteRows) {
      if (!seen.has(row.id)) {
        seen.add(row.id);
        combined.push(row);
      }
    }
    for (const seed of INITIAL_LISTINGS) {
      if (!seen.has(seed.id) && !remoteRows.some((r) => r.title === seed.title)) {
        seen.add(seed.id);
        combined.push(seed);
      }
    }
    return combined;
  }, []);

  const fetchListings = useCallback(async () => {
    setLoadingListings(true);
    try {
      const { data, error } = await supabase
        .from('listings')
        .select('id, title, price_krw, category, seller_name, campus_zone, urgency_badge, image_url, created_at')
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data)) {
        setListings(mergeWithSeedListings(data as Listing[]));
      } else {
        if (error) {
          console.warn('Supabase listings fetch fallback:', error.message);
        }
        setListings(INITIAL_LISTINGS);
      }
    } catch (err) {
      console.warn('Supabase connection fallback:', err);
      setListings(INITIAL_LISTINGS);
    } finally {
      setLoadingListings(false);
    }
  }, [mergeWithSeedListings]);

  useEffect(() => {
    fetchListings();

    const channel = supabase
      .channel('listings-realtime-feed')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'listings' },
        (payload) => {
          if (payload.eventType === 'INSERT' && payload.new) {
            const inserted = payload.new as Listing;
            setListings((prev) => {
              if (prev.some((item) => item.id === inserted.id)) return prev;
              return [inserted, ...prev];
            });
          } else if (payload.eventType === 'DELETE' && payload.old) {
            const removed = payload.old as { id?: string };
            if (removed.id) {
              setListings((prev) => prev.filter((item) => item.id !== removed.id));
            }
          } else {
            fetchListings();
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchListings]);

  const handleOnboardingComplete = (student: VerifiedStudent) => {
    setVerifiedStudent(student);
    try {
      localStorage.setItem(STORAGE_STUDENT_KEY, JSON.stringify(student));
    } catch {
      // ignore storage errors
    }
    setScreen('home');
    showToast(`${student.department} ${student.name}님, 인증이 완료되었습니다!`);
  };

  const handleResetOnboarding = () => {
    setVerifiedStudent(null);
    try {
      localStorage.removeItem(STORAGE_STUDENT_KEY);
    } catch {
      // ignore
    }
  };

  const handleToggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmitListing = async (
    payload: NewListingInput,
    customDescription: string
  ): Promise<{ ok: boolean; error?: string }> => {
    try {
      const { data, error } = await supabase
        .from('listings')
        .insert([
          {
            title: payload.title,
            price_krw: payload.price_krw,
            category: payload.category,
            seller_name: payload.seller_name,
            campus_zone: payload.campus_zone,
            urgency_badge: payload.urgency_badge,
            image_url: payload.image_url,
          },
        ])
        .select('id, title, price_krw, category, seller_name, campus_zone, urgency_badge, image_url, created_at')
        .single();

      if (error || !data) {
        console.warn('Supabase insert error, applying local preview item:', error?.message);
        const fallbackRow: Listing = {
          id: `local-${Date.now()}`,
          ...payload,
          created_at: new Date().toISOString(),
        };
        if (customDescription) {
          setCustomDescriptions((prev) => ({ ...prev, [fallbackRow.id]: customDescription }));
        }
        setListings((prev) => [fallbackRow, ...prev]);
        setScreen('home');
        showToast('매물이 피드에 등록되었습니다! (DB 정책 확인 필요 시 콘솔 참조)');
        return { ok: true };
      }

      const created = data as Listing;
      if (customDescription) {
        setCustomDescriptions((prev) => ({ ...prev, [created.id]: customDescription }));
      }
      setListings((prev) => {
        if (prev.some((item) => item.id === created.id)) return prev;
        return [created, ...prev];
      });
      setScreen('home');
      showToast('인하공전 마켓에 새 매물이 실시간 등록되었습니다!');
      return { ok: true };
    } catch (err) {
      const msg = err instanceof Error ? err.message : '등록 중 오류가 발생했습니다.';
      return { ok: false, error: msg };
    }
  };

  const myListings = useMemo(() => {
    if (!verifiedStudent) return listings.slice(0, 2);
    const mine = listings.filter(
      (item) =>
        item.seller_name.includes(verifiedStudent.name) || item.id === 'seed-6'
    );
    return mine.length > 0 ? mine : listings.slice(0, 2);
  }, [listings, verifiedStudent]);

  if (!verifiedStudent) {
    return <OnboardingScreen onComplete={handleOnboardingComplete} />;
  }

  const hideBottomBar = screen === 'detail' || screen === 'enroll';

  const navItems: Array<{ id: ScreenId; label: string; icon: React.ReactNode; hasBadge?: boolean }> = [
    { id: 'home', label: '장터', icon: <Store className="w-5 h-5" /> },
    { id: 'campus', label: '캠퍼스생활', icon: <Home className="w-5 h-5" /> },
    { id: 'spots', label: '직거래스팟', icon: <Compass className="w-5 h-5" /> },
    { id: 'chat', label: '쪽지·채팅', icon: <MessageSquare className="w-5 h-5" />, hasBadge: true },
    { id: 'my', label: '내 정보', icon: <User className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-slate-900">
      {toastMsg && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 whitespace-nowrap">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Top Navigation Bar (Desktop 3-Zone Contract + Compact Mobile Header) */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setScreen('home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-left"
          >
            <BrandMark size={34} />
            <span className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900">
              인하공전 마켓
            </span>
          </button>

          {/* Zone 2: Desktop Single-Line Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive =
                screen === item.id || (screen === 'detail' && item.id === 'home');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScreen(item.id)}
                  className={`relative py-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#3B38EC]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {item.hasBadge && (
                    <span className="ml-1 inline-block w-1.5 h-1.5 rounded-full bg-[#FF5A36] align-middle" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile Utilities */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowNotifications((v) => !v)}
                aria-label="알림"
                className="relative w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-700"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#FF5A36]" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-3 z-40 space-y-2">
                  <p className="text-xs font-extrabold text-slate-900 px-1">캠퍼스 알림</p>
                  <button
                    type="button"
                    onClick={() => {
                      setShowNotifications(false);
                      setScreen('chat');
                    }}
                    className="w-full text-left p-2.5 rounded-xl bg-[#F6F7FB] hover:bg-[#EEF0FF] transition-colors"
                  >
                    <p className="text-xs font-bold text-slate-900">
                      정비마스터님이 1:1 채팅을 보냈어요
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      7호관 로비 화요일 12:20 공강 약속 확정
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowNotifications(false);
                      setScreen('my');
                    }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    <p className="text-xs font-bold text-slate-900">매너학점 4.38 달성!</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      모범 장학생(상위 3%) 뱃지가 유지되고 있어요
                    </p>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setScreen('my')}
              aria-label="내 정보"
              className="lg:hidden w-10 h-10 rounded-full bg-[#3B38EC] text-white font-bold text-xs flex items-center justify-center shrink-0"
            >
              {verifiedStudent.name.slice(0, 1)}
            </button>

            <button
              type="button"
              onClick={() => setScreen('enroll')}
              className="hidden lg:inline-flex min-h-[40px] px-4 py-2 rounded-xl bg-[#FF5A36] hover:bg-[#F04C27] text-white text-xs font-bold items-center gap-1.5 shadow-sm transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4 stroke-[2.75]" />
              <span>물품 글쓰기</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6">
        {screen === 'home' && (
          <HomeMarketplace
            listings={listings}
            loading={loadingListings}
            likedIds={likedIds}
            onToggleLike={handleToggleLike}
            onSelectListing={(listing) => {
              setSelectedListing(listing);
              setScreen('detail');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenEnroll={() => {
              setScreen('enroll');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenSafeSpots={() => {
              setScreen('spots');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {screen === 'detail' && selectedListing && (
          <ProductDetailScreen
            listing={selectedListing}
            isLiked={likedIds.includes(selectedListing.id)}
            customDescription={customDescriptions[selectedListing.id]}
            onToggleLike={handleToggleLike}
            onBack={() => setScreen('home')}
            onStartChat={(listing, spotName) => {
              setChatListing(listing);
              setChatPreferredSpot(spotName);
              setScreen('chat');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {screen === 'enroll' && (
          <EnrollScreen
            student={verifiedStudent}
            onCancel={() => setScreen('home')}
            onSubmitListing={handleSubmitListing}
          />
        )}

        {screen === 'chat' && (
          <ChatScreen
            activeListing={chatListing}
            preferredSpot={chatPreferredSpot}
            onBack={() => setScreen('home')}
          />
        )}

        {screen === 'my' && (
          <MyInhaScreen
            student={verifiedStudent}
            myListings={myListings}
            onSelectListing={(listing) => {
              setSelectedListing(listing);
              setScreen('detail');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenEnroll={() => setScreen('enroll')}
            onResetOnboarding={handleResetOnboarding}
          />
        )}

        {screen === 'campus' && (
          <CampusLifeScreen onOpenEnroll={() => setScreen('enroll')} />
        )}

        {screen === 'spots' && (
          <SafeSpotsScreen onBackToMarket={() => setScreen('home')} />
        )}
      </main>

      {/* Mobile Fixed Bottom Tab Bar */}
      {!hideBottomBar && (
        <nav
          aria-label="하단 메뉴"
          className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 h-16 px-2 grid grid-cols-5 items-center"
        >
          {navItems.map((item) => {
            const isActive = screen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setScreen(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  isActive ? 'text-[#3B38EC]' : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <div className="relative">
                  {item.icon}
                  {item.hasBadge && (
                    <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-[#FF5A36]" />
                  )}
                </div>
                <span className={`text-[10px] tracking-tight whitespace-nowrap ${isActive ? 'font-bold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
