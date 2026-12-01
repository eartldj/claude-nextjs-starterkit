import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { STACK_ITEMS } from '@/constants/home'

// 사용 중인 기술스택을 카드로 보여주는 섹션 (#stack 앵커 대상)
export function StackSection() {
  return (
    <section
      id="stack"
      className="scroll-mt-16 mx-auto w-full max-w-6xl px-4 py-16"
    >
      <h2 className="mb-8 text-center text-3xl font-bold">기술스택</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STACK_ITEMS.map((item) => (
          <Card key={item.name} size="sm">
            <CardHeader>
              <CardTitle>{item.name}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  )
}
