import HeroSection from './components/HeroSection';
import FeatureCard from './components/FeatureCard';
import TechStack from './components/TechStack';

/**
 * 홈 페이지
 * 히어로 섹션, 기능 카드, 기술 스택으로 구성된 랜딩 페이지
 */
export default function Home() {
  const features = [
    {
      icon: '⚡',
      title: '빠른 성능',
      description: 'Next.js 15의 최신 최적화로 빠른 로딩 속도와 우수한 성능을 제공합니다.',
    },
    {
      icon: '🛡️',
      title: '타입 안전성',
      description: 'TypeScript를 통해 런타임 에러를 줄이고 개발 경험을 향상시킵니다.',
    },
    {
      icon: '🎨',
      title: '아름다운 UI',
      description: 'shadcn/ui와 TailwindCSS로 현대적이고 반응형 UI를 빠르게 구축합니다.',
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <HeroSection />

      {/* 기능 카드 섹션 */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">주요 기능</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <TechStack />
    </main>
  );
}
