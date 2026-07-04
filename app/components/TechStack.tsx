'use client';

import { Badge } from '@/components/ui/badge';

/**
 * 기술 스택 배지 섹션
 * 프로젝트에 사용된 주요 기술들을 shadcn/ui Badge로 표시
 */
export default function TechStack() {
  const technologies = [
    { name: 'Next.js 15', variant: 'default' as const },
    { name: 'React 19', variant: 'secondary' as const },
    { name: 'TypeScript', variant: 'outline' as const },
    { name: 'TailwindCSS v4', variant: 'default' as const },
    { name: 'shadcn/ui', variant: 'secondary' as const },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">기술 스택</h2>
        <div className="flex flex-wrap gap-3 justify-center">
          {technologies.map((tech) => (
            <Badge key={tech.name} variant={tech.variant} className="text-sm px-4 py-2">
              {tech.name}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
