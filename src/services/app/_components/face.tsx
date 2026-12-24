import type { ImageAsset } from '@/lib/image'
import { cn } from '@/lib/utils'
import { Photo } from './photo'

/** 디자이너 사진에서 얼굴과 어깨만 크게 보이는 작은 칸. 사진은 세로 3:4 이고 얼굴이 위쪽 가운데에 있다. */
export function Face({ image, className }: { image: ImageAsset; className?: string }) {
  return (
    <span className={cn('block overflow-hidden', className)}>
      <Photo image={image} alt="" sizes="160px" className="size-full origin-[50%_13%] scale-[2.1] object-[50%_0%]" />
    </span>
  )
}
