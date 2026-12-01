import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { FEATURE_ITEMS } from '@/constants/home'

// 주요 기능을 카드 그리드로 보여주는 섹션 (#features 앵커 대상)
export function FeaturesSection() {
  return (
    <section
      id="features"
      className="scroll-mt-16 mx-auto w-full max-w-6xl px-4 py-16"
    >
      <h2 className="mb-8 text-center text-3xl font-bold">주요 기능</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURE_ITEMS.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <item.icon className="size-8 text-primary" />
              <CardTitle className="mt-2">{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  )
}
