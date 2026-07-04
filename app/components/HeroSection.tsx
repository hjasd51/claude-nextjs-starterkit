'use client';

import { Button } from '@/components/ui/button';

/**
 * 히어로 섹션
 * 메인 타이틀, 부제목, CTA 버튼으로 구성
 */
export default function HeroSection() {
  return (
    <section className="flex items-center justify-center min-h-screen bg-gradient-to-b from-background via-background to-background px-4">
      <div className="max-w-3xl text-center">
        {/* 메인 타이틀 */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Next.js 스타터킷
          </span>
        </h1>

        {/* 부제목 */}
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Next.js 15, TypeScript, TailwindCSS v4, shadcn/ui로 빠르게 시작하는
          모던 웹 개발 스타터킷입니다.
        </p>

        {/* CTA 버튼 */}
        <div className="flex gap-4 justify-center flex-wrap">
          <Button size="lg">시작하기</Button>
          <Button size="lg" variant="outline">
            GitHub
          </Button>
        </div>
      </div>
    </section>
  );
}
