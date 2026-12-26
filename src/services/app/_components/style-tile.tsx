import { spanLabel, styleWork, won, type Salon, type Style } from '@/lib/salon'
import { Photo } from './photo'

/** 스타일 한 칸. 손을 올리면 앞모습이 옆모습으로 바뀐다. 누르는 요소는 부르는 쪽이 감싼다. */
export function StyleTile({ salon, style, sizes, eager }: { salon: Salon; style: Style; sizes: string; eager?: boolean }) {
  const work = styleWork(salon, style)
  return (
    <span className="group/tile block w-full text-left">
      <span className="relative block overflow-hidden">
        <Photo image={style.front} alt={`${style.name} 앞모습`} eager={eager} sizes={sizes} className="aspect-[4/5] w-full" />
        <Photo image={style.side} alt="" sizes={sizes} className="absolute inset-0 size-full opacity-0 transition-opacity duration-500 group-hover/tile:opacity-100 max-md:hidden" />
      </span>
      <span className="flex flex-col gap-1 px-3 pt-3 whitespace-normal md:px-4">
        <span className="text-body font-medium">{style.name}</span>
        <span className="text-label font-normal text-muted-foreground tabular-nums">{won(work.price)} · {spanLabel(work.minutes)}</span>
      </span>
    </span>
  )
}
