import type { ImageAsset } from '@/lib/image'
import { cn } from '@/lib/utils'
import { Photo } from './photo'

/** 예약 화면의 작은 프로필 사진. */
export function Face({ image, className }: { image: ImageAsset | null; className?: string }) {
  return (
    <span className={cn('block overflow-hidden', className)}>
      <Photo image={image} alt="" sizes="160px" className="size-full object-[50%_25%]" />
    </span>
  )
}
