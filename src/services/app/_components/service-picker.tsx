'use client'

import { CheckIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { KINDS, minutesOf, spanLabel, won, type Kind, type Length, type Salon } from '@/lib/salon'
import { cn } from '@/lib/utils'
import { LengthTabs } from './length-tabs'

type Pick = { length: Length; ids: string[] }

/** 길이를 고르면 그 길이의 값과 시간이 나오는 가격표. 줄을 누르면 담긴다. 펌 둘처럼 같은 갈래는 하나만 고른다. */
export function ServicePicker({ salon, value: { length, ids }, only, onChange }: { salon: Salon; value: Pick; only?: string[]; onChange(value: Pick): void }) {
  const services = salon.services.filter(({ id }) => !only || only.includes(id))
  function toggle(id: string, kind: Kind) {
    const others = ids.filter((other) => salon.services.find((service) => service.id === other)?.kind !== kind)
    onChange({ length, ids: ids.includes(id) ? ids.filter((other) => other !== id) : [...others, id] })
  }
  return (
    <div>
      <LengthTabs value={length} onChange={(next) => onChange({ length: next, ids })} />
      <div className="mt-6 space-y-9 md:mt-8">
        {(Object.keys(KINDS) as Kind[]).map((kind) => {
          const rows = services.filter((service) => service.kind === kind)
          return rows.length ? (
            <section key={kind} className="grid border-t border-foreground md:grid-cols-[8rem_1fr]">
              <h3 className="pt-4 text-body font-medium max-md:pb-1">{KINDS[kind]}</h3>
              <ul>
                {rows.map((service) => {
                  const on = ids.includes(service.id)
                  return (
                    <li key={service.id} className="border-b border-border last:border-0">
                      <Button type="button" variant="plain" size="none" aria-pressed={on} onClick={() => toggle(service.id, kind)} className="group flex min-h-18 w-full items-center gap-4 rounded-none py-3 text-left whitespace-normal">
                        <span aria-hidden="true" className={cn('grid size-5 shrink-0 place-items-center border transition-colors', on ? 'border-foreground bg-foreground text-background' : 'border-border-strong group-hover:border-foreground')}>{on ? <CheckIcon className="size-3.5" /> : null}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-body font-medium">{service.name}</span>
                          {service.line ? <span className="block text-label font-normal text-pretty text-muted-foreground">{service.line}</span> : null}
                        </span>
                        <span className="shrink-0 text-right tabular-nums">
                          <span className="block text-body font-medium">{won(service.prices[length])}</span>
                          <span className="block text-label font-normal text-muted-foreground">{spanLabel(minutesOf(service, length))}</span>
                        </span>
                      </Button>
                    </li>
                  )
                })}
              </ul>
            </section>
          ) : null
        })}
      </div>
      {salon.priceNote ? <p className="mt-6 max-w-xl text-label text-pretty text-muted-foreground">{salon.priceNote}</p> : null}
    </div>
  )
}
