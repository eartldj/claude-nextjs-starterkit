import Link from 'next/link'
import { HouseIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'

// 존재하지 않는 경로에서 표시되는 404 페이지
export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-24 text-center">
      <HouseIcon className="size-12 text-muted-foreground" />
      <h1 className="text-4xl font-bold">페이지를 찾을 수 없습니다</h1>
      <p className="text-muted-foreground">
        요청하신 주소가 잘못되었거나 페이지가 이동되었을 수 있습니다.
      </p>
      <Button render={<Link href="/" />}>홈으로 돌아가기</Button>
    </main>
  )
}
