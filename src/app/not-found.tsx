import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '페이지를 찾을 수 없습니다 | 울산 365 포탈정보',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="min-h-[60vh] bg-[#F5F7FA] text-[#1F2937] font-sans px-4 py-16 md:py-24">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-5">
        <p className="text-[64px] md:text-[88px] font-black leading-none text-[#0F1A2B]">
          404
        </p>
        <div className="w-16 h-1 bg-[#C9A857] rounded-full" />
        <h1 className="text-[26px] md:text-[32px] font-extrabold text-[#0F1A2B] break-keep">
          페이지를 찾을 수 없습니다
        </h1>
        <p className="text-[16px] md:text-[18px] text-slate-600 leading-relaxed break-keep">
          주소가 바뀌었거나 삭제된 페이지입니다.
          아래에서 필요한 정보를 다시 찾아보세요.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-2">
          <Link
            href="/"
            className="bg-[#0F1A2B] text-white font-bold px-6 py-3.5 rounded-2xl hover:bg-[#C9A857] transition-colors"
          >
            홈으로 가기
          </Link>
          <Link
            href="/blog?category=복지"
            className="bg-white border-[2px] border-[#0F1A2B] text-[#0F1A2B] font-bold px-6 py-3.5 rounded-2xl hover:bg-slate-50 transition-colors"
          >
            복지 정보
          </Link>
          <Link
            href="/blog?category=행사"
            className="bg-white border-[2px] border-[#0F1A2B] text-[#0F1A2B] font-bold px-6 py-3.5 rounded-2xl hover:bg-slate-50 transition-colors"
          >
            행사·축제
          </Link>
        </div>
      </div>
    </main>
  );
}
