import { dayState, startsOn, WEEKDAYS, type Day, type DaySheet, type DayState, type Minute, type Rate } from '@/lib/booking'
import type { Designer, DesignerInput, Salon, VisitCalendar } from './types'
import { canDo, type Work } from './work'

/** 고른 것. 디자이너를 고르지 않았으면 null 이고 누구든 괜찮다는 뜻이다. */
export type VisitPick = { work: Work | null; designer: Designer | null }
/** 달력 한 칸. away 는 살롱은 열지만 고른 일이나 디자이너로는 받을 시각이 없는 날이다. */
export type VisitDay = { day: Day; state: DayState | 'away' }

export const DAY_NOTE: Record<VisitDay['state'], string> = { open: '가능', full: '마감', closed: '휴무', away: '자리 없음' }

export const designersFor = (designers: Designer[], { work, designer }: VisitPick): Designer[] =>
  (designer ? [designer] : designers).filter((item) => !work || canDo(item, work))

const shortest = ({ services }: Salon) => Math.min(...services.map(({ minutes }) => minutes))
const sheetOf = (calendar: VisitCalendar, designer: Designer, day: Day): DaySheet | undefined =>
  calendar.designers[designer.id]?.find((sheet) => sheet.day === day)
const daysOf = (designers: Designer[], calendar: VisitCalendar): Day[] => (calendar.designers[designers[0]?.id] ?? []).map(({ day }) => day)

/**
 * 첫 화면과 예약 달력이 함께 쓰는 하루하루의 상태.
 * 마감과 휴무는 살롱 전체로만 정하므로 무엇을 골랐든, 어느 화면에서 보든 같은 날은 같은 말이 나온다.
 * 고른 일이나 디자이너 때문에 받을 수 없는 날은 마감이 아니라 '자리 없음'이다.
 */
export function visitDays(salon: Salon, designers: Designer[], calendar: VisitCalendar, pick: VisitPick = { work: null, designer: null }): VisitDay[] {
  return daysOf(designers, calendar).map((day) => {
    const sheets = designers.flatMap((designer) => sheetOf(calendar, designer, day) ?? [])
    const state = dayState(sheets, shortest(salon), salon.booking, calendar.now)
    const picked = pick.work || pick.designer
    return { day, state: state === 'open' && picked && !visitTimes(salon, designers, calendar, pick, day).length ? 'away' : state }
  })
}

export type VisitTime = { start: Minute; designer: Designer }
/** 그날 고를 수 있는 시각. 걸리는 시간이 통째로 비어 있는 시각만 준다. 누구든 괜찮으면 그 시각에 비어 있는 첫 디자이너를 붙인다. */
export function visitTimes(salon: Salon, designers: Designer[], calendar: VisitCalendar, pick: VisitPick, day: Day): VisitTime[] {
  const minutes = pick.work?.minutes ?? shortest(salon)
  const times = new Map<Minute, Designer>()
  for (const designer of designersFor(designers, pick)) {
    const sheet = sheetOf(calendar, designer, day)
    if (sheet) for (const start of startsOn(sheet, minutes, salon.booking, calendar.now)) if (!times.has(start)) times.set(start, designer)
  }
  return [...times].map(([start, designer]) => ({ start, designer })).sort((a, b) => a.start - b.start)
}

export type Opening = { designer: Designer; day: Day; starts: Minute[] }
/** 이 일을 맡는 디자이너마다 가장 가까운 날과 그날의 시각. 두 달 안에 자리가 없는 분은 뺀다. */
export function openings(salon: Salon, designers: Designer[], calendar: VisitCalendar, work: Work): Opening[] {
  return designersFor(designers, { work, designer: null }).flatMap((designer) => {
    for (const day of daysOf(designers, calendar)) {
      const starts = visitTimes(salon, designers, calendar, { work, designer }, day).map(({ start }) => start)
      if (starts.length) return [{ designer, day, starts }]
    }
    return []
  })
}

/** 첫 화면에 적는 분들. 오늘 예약되는 디자이너와 가장 이른 시각이고, 오늘이 마감이나 휴무면 다음으로 가능한 날이다. */
export function nextOpenDay(salon: Salon, designers: Designer[], calendar: VisitCalendar): { day: Day; list: VisitTime[] } | null {
  const day = visitDays(salon, designers, calendar).find(({ state }) => state === 'open')?.day
  if (!day) return null
  return { day, list: designers.flatMap((designer) => visitTimes(salon, designers, calendar, { work: null, designer }, day).slice(0, 1)) }
}

/** 화 · 수 · 금 처럼 일하는 요일. 살롱이 쉬는 요일은 뺀다. */
export const workDays = (salon: Salon, week: DesignerInput['week']): string =>
  [1, 2, 3, 4, 5, 6, 0].filter((day) => week[day].open && salon.hours.week[day].open).map((day) => WEEKDAYS[day]).join(' · ')

/** 요일마다 일하는 시간을 표에 넣는 줄로 바꾼다. 값은 시술마다 정하므로 0 으로 둔다. */
export const weekRates = (week: DesignerInput['week']): Rate[] => week.map((hour, day) => ({ ...hour, day: String(day), price: 0 }))

/** 살롱이 한 주 가운데 가장 일찍 여는 시각과 가장 늦게 닫는 시각 */
export function openRange({ hours }: Salon): { from: Minute; to: Minute } {
  const open = hours.week.filter((hour) => hour.open)
  if (!open.length) return { from: 600, to: 1200 }
  return { from: Math.min(...open.map(({ opensAt }) => opensAt)), to: Math.max(...open.map(({ closesAt }) => closesAt)) }
}
