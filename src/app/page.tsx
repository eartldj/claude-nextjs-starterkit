import { FeaturesSection } from '@/components/home/features-section'
import { HeroSection } from '@/components/home/hero-section'
import { StackSection } from '@/components/home/stack-section'

// 홈 화면: 히어로, 기능 카드, 기술스택 카드 섹션 조합
export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <FeaturesSection />
      <StackSection />
    </main>
  )
}
