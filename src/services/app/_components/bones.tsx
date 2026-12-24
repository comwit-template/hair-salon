import { Skeleton } from '@/lib/components/ui/skeleton'
import { container } from './styles'

/** 안쪽 화면을 기다리는 동안의 자리. 큰 영어 이름 아래에 사진 네 칸이 붙는다. */
export function PageBones() {
  return (
    <div className="pt-8 pb-24 md:pt-14" aria-hidden="true">
      <div className={container}><Skeleton className="h-24 w-64 md:h-44 md:w-[26rem]" /></div>
      <div className="mt-10 grid grid-cols-2 gap-px md:grid-cols-4">
        {[0, 1, 2, 3].map((index) => <Skeleton key={index} className="aspect-[4/5] w-full rounded-none" />)}
      </div>
    </div>
  )
}
