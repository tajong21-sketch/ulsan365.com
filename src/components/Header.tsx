"use client";

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';
import { siteConfig } from '@/lib/site';

function HeaderInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get('category') || '';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // 스크롤 시 헤더 디자인 변경 효과
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: '아시나요', path: '/about' },
    { name: '복지 정보', path: '/blog?category=복지' },
    { name: '경제 정보', path: '/blog?category=경제' },
    { name: '생활 정보', path: '/blog?category=생활' },
    { name: '행사·축제', path: '/blog?category=행사' },
    { name: '명소·관광', path: '/blog?category=명소' },
    { name: 'FAQ', path: '/qna', highlight: true },
  ];

  return (
    <header className={`bg-[#0F1A2B] text-white h-[76px] md:h-[84px] sticky top-0 z-50 flex items-center transition-all duration-300 ${scrolled ? 'shadow-[0_4px_15px_rgba(0,0,0,0.3)] border-b border-slate-700' : 'border-b border-slate-800/50'}`}>
      <div className="max-w-6xl mx-auto w-full px-4 md:px-5 flex justify-between items-center h-full gap-4 md:gap-6 lg:gap-8">
        {/* Logo - 포털 스타일 로고 디자인 */}
        <Link href="/" className="flex items-center group flex-shrink-0 gap-3">
          {/* 로고 이미지 (크기 확대 및 반짝이는 움직임 효과 추가) */}
          <div className="relative w-12 h-12 md:w-14 md:h-14 bg-white rounded-xl flex items-center justify-center p-2 shadow-[0_0_20px_rgba(201,168,87,0.4)] animate-[pulse_2s_infinite]">
            <img src="/ulsan_logo.png" alt="울산 로고" className="w-full h-full object-contain relative z-10 group-hover:scale-110 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/60 to-transparent"></div>
          </div>
          <div className="flex flex-col justify-between py-1 h-12 md:h-14">
            <span className="text-[25px] md:text-[30.5px] font-black tracking-[-0.04em] text-white group-hover:text-[#C9A857] transition-colors duration-300 lowercase leading-none">
              ulsan365<span className="text-[#C9A857]">.</span>com
            </span>
            <div className="w-full flex justify-between items-center px-0.5">
              {"ULSAN PORTAL INFO".split("").map((char, i) => (
                <span key={i} className="text-[12px] md:text-[15.5px] font-black text-[#C9A857] leading-none uppercase">
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </div>
          </div>
        </Link>
        
        <nav className="hidden lg:flex flex-1 items-center justify-center gap-[24px] xl:gap-[30px]">
          {menuItems.map((item, idx) => {
            const itemCategory = item.path.includes('category=') ? item.path.split('category=')[1] : '';
            const isActive = item.path === '/qna'
              ? pathname === '/qna'
              : item.path.startsWith('/blog')
                ? pathname.startsWith('/blog') && itemCategory === currentCategory
                : pathname === item.path;

            return (
              <div key={idx} className="relative group/menu h-full flex items-center">
                <Link
                  href={item.path}
                  className={`relative text-[16px] md:text-[19px] font-[900] transition-colors duration-200 group/item whitespace-nowrap flex items-center gap-1.5 py-6 ${
                    isActive
                      ? 'text-[#FFE08A] drop-shadow-[0_0_8px_rgba(255,224,138,0.5)]'
                      : 'text-white hover:text-[#FFE08A]'
                  }`}
                >
                  {item.highlight && <span className="text-[12px] font-black">✨</span>}
                  {item.name}
                  <span className={`absolute bottom-4 left-0 h-[3px] bg-[#C9A857] shadow-[0_0_10px_rgba(201,168,87,0.5)] transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover/item:w-full'}`}></span>
                </Link>

              </div>
            );
          })}

          <form action="/blog" method="get" role="search" className="ml-1 hidden lg:flex items-center">
            <label className="sr-only" htmlFor="site-search">사이트 내부 검색</label>
            <input
              id="site-search"
              name="q"
              type="search"
              placeholder="검색어 입력"
              className="h-11 w-36 xl:w-52 rounded-full border border-slate-600 bg-white/10 px-4 text-[14px] font-semibold text-white placeholder:text-slate-400 focus:border-[#C9A857] focus:outline-none"
            />
            <button
              type="submit"
              title="사이트 내부 검색"
              aria-label="사이트 내부 검색"
              className="relative -ml-11 inline-flex h-11 w-11 items-center justify-center rounded-full text-[#FFE08A] transition-colors hover:text-[#FFF4BF]"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </form>
          <Link
            href="/blog"
            title="사이트 내부 검색"
            aria-label="사이트 내부 검색"
            className="ml-1 relative inline-flex h-11 w-11 md:h-12 md:w-12 hidden items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,224,138,0.22),rgba(21,32,51,0.96)_58%)] text-[#FFE08A] shadow-[0_0_18px_rgba(201,168,87,0.28),0_8px_20px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:text-[#FFF4BF]"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </Link>
        </nav>

        <Link href="/blog" title="사이트 내부 검색" aria-label="사이트 내부 검색" className="lg:hidden ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full text-[#FFE08A]">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </Link>
        {/* 모바일 햄버거 버튼 */}
        <button
          className="lg:hidden p-2 text-slate-300 hover:text-[#C9A857] focus:outline-none transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
        >
          {isMobileMenuOpen ? (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* 모바일 전체 화면 메뉴 (오버레이 스타일) */}
      <div className={`fixed inset-0 top-[72px] bg-[#0F1A2B] z-40 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <div className="flex flex-col py-8 px-6 gap-2 h-full overflow-y-auto pb-20">
          <form action="/blog" method="get" role="search" className="mb-4 flex items-center gap-2">
            <label className="sr-only" htmlFor="site-search-mobile">사이트 내부 검색</label>
            <input
              id="site-search-mobile"
              name="q"
              type="search"
              placeholder="청년월세, 야간약국, 대형폐기물"
              className="h-12 flex-1 rounded-xl border border-slate-600 bg-white/10 px-4 text-[16px] font-semibold text-white placeholder:text-slate-400 focus:border-[#C9A857] focus:outline-none"
            />
            <button type="submit" className="h-12 rounded-xl bg-[#C9A857] px-4 text-[16px] font-black text-[#0F1A2B]">검색</button>
          </form>
          {menuItems.map((item, idx) => (
            <div key={idx} className="flex flex-col">
              <div className={`py-4 text-[20px] font-bold border-b border-slate-800/50 flex justify-between items-center group active:text-[#C9A857] ${item.highlight ? 'text-[#C9A857]' : 'text-white'}`}>
                <Link href={item.path} onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-2 ${item.highlight ? 'px-3 py-1 rounded-full bg-[#C9A857]/10' : ''}`}>
                  {item.highlight && <span className="text-[12px]">✨</span>}
                  {item.name}
                </Link>
                {item.highlight && <span className="text-[12px] text-[#C9A857]">빠른 확인</span>}
              </div>
            </div>
          ))}
          <div className="mt-12 text-center text-slate-500 text-sm">
            © 2026 울산 아시나요 포털
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Header() {
  return (
    <Suspense fallback={null}>
      <HeaderInner />
    </Suspense>
  );
}
