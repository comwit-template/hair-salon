import {
  bookableUntil, daysFrom, formatPhone, joinSlots, kstNow, momentOf, slotsOf, startProblem, timeOf, workSpans, type DaySheet, type Rate,
} from '@/lib/booking'
import {
  bookingCode, bookingSchema, canDo, LENGTHS, readAnswers, readCode, weekRates, workOf, type Booking, type Designer, type VisitCalendar,
} from '@/lib/salon'
import { kstDateTime } from '@/lib/kst'
import type { BookingAPI } from '@/services/app/api/booking'
import type { SalonAPI } from '@/services/app/api/salon'
import { salon, designers as items, questions } from './items'
import { keepBookings, keptBookings } from './kept'
import { sampleVisits } from './occupancy'

const designers: Designer[] = items.filter(({ active }) => active).map(({ active: _active, ...designer }) => ({ ...designer, id: designer.slug }))

/** 테스트, 스토리, `pnpm seed:salon` 이 함께 쓰는 견본 내용 */
export const sampleData = { salon, designers: items, questions }

export const sampleSalonApi: SalonAPI = {
  find: async () => structuredClone({ salon, designers, questions }),
}

/** 예약이 차지하는 시간. 시술 뒤에 정리하는 시간까지 넣는다. */
const spanOf = (start: number, minutes: number) =>
  slotsOf('time', momentOf('2000-01-01', start), momentOf('2000-01-01', start + minutes + salon.booking.buffer)).map(timeOf)

export function sampleCalendar(at = new Date()): VisitCalendar {
  const now = kstNow(at)
  const days = daysFrom(now.day, bookableUntil(now.day, salon.booking.months))
  const mine = keptBookings().filter(({ status }) => status !== 'cancelled')
  const sheets = (designer: Designer, index: number, rates: Rate[]): DaySheet[] =>
    days.map((day) => {
      const windows = workSpans(salon.hours, rates, day)
      const slots = [...sampleVisits(salon.hours, index, day, windows), ...mine.filter((booking) => booking.designerId === designer.id && booking.day === day)]
        .flatMap(({ start, minutes }) => spanOf(start, minutes))
      return { day, windows, busy: joinSlots([...new Set(slots)]) }
    })
  return { now, designers: Object.fromEntries(designers.map((designer, index) => [designer.id, sheets(designer, index, weekRates(designer.week))])) }
}

const same = (booking: Booking, code: string, phone: string) =>
  booking.code === readCode(code) && booking.phone === formatPhone(phone)

/** 실제 API 와 같은 모양의 견본 예약. 규칙은 서버와 같은 함수로 본다. */
export const sampleBooking: BookingAPI = {
  calendar: async () => sampleCalendar(),
  async create(input) {
    const parsed = bookingSchema.safeParse(input)
    if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? '입력한 내용을 확인해 주세요.')
    const { designerId, styleId, length, serviceIds, day, start, minutes, price, answers, agreed: _agreed, ...person } = parsed.data
    const designer = designers.find(({ id }) => id === designerId)
    const work = workOf(salon, { styleId, length, serviceIds })
    if (!designer || !work || !canDo(designer, work)) throw new Error('현재 예약할 수 없는 시술입니다. 다른 시술을 선택해 주세요.')
    if (work.minutes !== minutes || work.price !== price) throw new Error('소요 시간이나 가격이 변경되었습니다. 예약 시간을 다시 선택해 주세요.')
    const calendar = sampleCalendar()
    const problem = startProblem(calendar.designers[designerId].find((sheet) => sheet.day === day), start, minutes, salon.booking, calendar.now)
    if (problem) throw new Error(problem)
    const read = readAnswers(questions, answers)
    if ('error' in read) throw new Error(read.error)
    const code = bookingCode()
    const booking: Booking = {
      ...person, id: code, code, designerId, designerName: designer.name, day, start, minutes, price,
      style: work.style?.name ?? '', length: LENGTHS[work.length], services: work.services.map(({ name }) => name),
      answers: read.answers, status: 'requested', createdLabel: kstDateTime(new Date()).slice(0, -3),
    }
    keepBookings([booking, ...keptBookings()])
    return booking
  },
  find: async (code, phone) => keptBookings().find((booking) => same(booking, code, phone)) ?? null,
  async cancel(code, phone) {
    const found = keptBookings().find((booking) => same(booking, code, phone))
    if (!found) throw new Error('예약을 찾을 수 없습니다.')
    const cancelled: Booking = { ...found, status: 'cancelled' }
    keepBookings(keptBookings().map((booking) => (booking.id === found.id ? cancelled : booking)))
    return cancelled
  },
}

export { keptBookings } from './kept'
export { fullDay, sampleVisits } from './occupancy'
