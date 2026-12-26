'use client'

import { useState } from 'react'
import { Button } from '@/lib/components/ui/button'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import { canDo, styleWork, type Salon } from '@/lib/salon'
import { LengthTabs, pageTitle, ServicePicker, StyleTile, type LengthPick } from '@/services/app/_components'
import type { Draft } from './use-draft'

/** 사진을 누르면 바로 시각으로 간다. 원하는 시술을 이미 알면 직접 골라 더한다. */
export function WorkStep({ salon, draft }: { salon: Salon; draft: Draft }) {
  const { asked, by, go } = draft
  const [shown, setShown] = useState<LengthPick>('all')
  const mine = salon.styles.filter((style) => !asked || canDo(asked, styleWork(salon, style)))
  const styles = mine.filter((style) => shown === 'all' || style.length === shown)
  return (
    <>
      <h1 className={pageTitle}>{by === 'style' ? '스타일 선택' : '시술 선택'}</h1>
      {asked ? (
        <p className="mt-2 text-body text-soft-foreground">
          {asked.name} {asked.role} 담당 시술{' '}
          <Button type="button" variant="plain" size="none" onClick={() => go({ designer: null })} className="inline text-body underline decoration-border-strong underline-offset-4 hover:decoration-current">모두 보기</Button>
        </p>
      ) : null}
      <SegmentedControl
        aria-label="고르는 방법"
        size="md"
        className="mt-6 rounded-none"
        options={[{ value: 'style', label: '스타일 사진' }, { value: 'service', label: '시술 목록' }]}
        value={by}
        onValueChange={(next) => go(next === 'style' ? { length: null, services: null, style: null, at: null, step: 'work' } : { style: null, length: 'medium', at: null, step: 'work' })}
      />
      {by === 'style' ? (
        <>
          <LengthTabs all value={shown} onChange={setShown} className="mt-3" />
          <ul className="-mx-5 mt-4 grid grid-cols-2 gap-y-6 md:mx-0 md:grid-cols-3 lg:grid-cols-4">
            {styles.map((style, index) => (
              <li key={style.id}>
                <Button type="button" variant="plain" size="none" aria-label={style.name} onClick={() => go({ style: style.id, at: null, step: 'time' }, 'push')} className="block w-full rounded-none whitespace-normal">
                  <StyleTile salon={salon} style={style} eager={index < 4} sizes="(min-width: 1024px) 24vw, 50vw" />
                </Button>
              </li>
            ))}
          </ul>
          {styles.length ? null : <p className="mt-8 text-body text-muted-foreground">해당 길이의 스타일이 없습니다. 다른 길이나 시술을 선택해 주세요.</p>}
        </>
      ) : (
        <div className="mt-3 max-w-4xl">
          <ServicePicker salon={salon} only={asked?.serviceIds} value={{ length: draft.length, ids: draft.serviceIds }} onChange={({ length, ids }) => go({ length, services: ids, at: null })} />
          {draft.work && !draft.able.length ? <p role="alert" className="mt-5 text-body text-destructive">한 디자이너가 모든 시술을 맡을 수 없습니다. 시술을 나누어 신청해 주세요.</p> : null}
        </div>
      )}
    </>
  )
}
