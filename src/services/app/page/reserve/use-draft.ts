'use client'

import { useSearchParams } from 'next/navigation'
import { clock, isDay, minuteOf, type Day } from '@/lib/booking'
import { designersFor, LENGTHS, visitDays, visitTimes, workOf, type Length, type SalonView, type VisitCalendar } from '@/lib/salon'

export const STEPS = ['work', 'time', 'person', 'confirm'] as const
export type Step = (typeof STEPS)[number]
export const STEP_NAMES: Record<Step, string> = { work: '스타일', time: '예약 시간', person: '예약자', confirm: '확인' }

type Change = {
  style?: string | null
  length?: Length | null
  services?: string[] | null
  designer?: string | null
  day?: Day | null
  at?: number | null
  step?: Step
}

/**
 * 고르는 중인 예약을 주소에 둔다. 뒤로 가기가 앞 단계로 가고, 새로 고쳐도 고른 것이 남는다.
 * 이름과 전화번호 같은 개인정보는 주소에 넣지 않는다.
 */
export function useDraft({ salon, designers }: SalonView, calendar: VisitCalendar | null) {
  const params = useSearchParams()

  // 주소는 누구나 고칠 수 있으므로 지금도 되는 것만 남긴다.
  const asLength = params.get('length')
  const length: Length = asLength && Object.hasOwn(LENGTHS, asLength) ? (asLength as Length) : 'medium'
  const serviceIds = (params.get('services') ?? '').split(',').filter((id) => salon.services.some((service) => service.id === id))
  /** 사진으로 고르는 중인지, 시술을 직접 고르는 중인지 */
  const by: 'style' | 'service' = !params.get('style') && asLength ? 'service' : 'style'
  const work = workOf(salon, by === 'service' ? { styleId: null, length, serviceIds } : { styleId: params.get('style') ?? '', length, serviceIds: [] })
  const able = designersFor(designers, { work, designer: null })
  /** 디자이너 소개에서 온 분. 고른 일을 맡지 않으면 아래의 designer 에서는 빠진다. */
  const asked = designers.find(({ slug }) => slug === params.get('designer')) ?? null
  /** 고른 디자이너. null 이면 누구든 괜찮다. */
  const designer = able.find(({ id }) => id === asked?.id) ?? null
  const pick = { work, designer }
  const days = calendar ? visitDays(salon, designers, calendar, pick) : null
  const wantedDay = params.get('day')
  const askedDay = wantedDay && isDay(wantedDay) ? (days?.find((item) => item.day === wantedDay) ?? null) : null
  const day = askedDay?.state === 'open' ? askedDay.day : null
  const times = calendar && day ? visitTimes(salon, designers, calendar, pick, day) : []
  const at = params.get('at')
  const time = (work && at && /^\d{2}:\d{2}$/.test(at) && times.find(({ start }) => start === minuteOf(at))) || null

  const wanted = Math.max(0, STEPS.indexOf((params.get('step') ?? (params.get('style') ? 'time' : 'work')) as Step))
  const reachable = !work || !able.length ? 0 : !time ? 1 : STEPS.length - 1
  const step = STEPS[Math.min(wanted, reachable)]

  function go({ at: start, services, ...change }: Change, how: 'push' | 'replace' = 'replace') {
    const next = new URLSearchParams(window.location.search)
    const entries = Object.entries({
      ...change,
      ...(services === undefined ? {} : { services: services?.length ? services.join(',') : null }),
      ...(start === undefined ? {} : { at: start === null ? null : clock(start) }),
    })
    for (const [key, value] of entries) {
      if (value === null || value === undefined) next.delete(key)
      else next.set(key, value)
    }
    window.history[how === 'push' ? 'pushState' : 'replaceState'](null, '', `?${next}`)
    if (how === 'push') window.scrollTo({ top: 0 })
  }
  return { work, by, length, serviceIds, able, asked, designer, days, askedDay, day, times, time, step, go }
}
export type Draft = ReturnType<typeof useDraft>
