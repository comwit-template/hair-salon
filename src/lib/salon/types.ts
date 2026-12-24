import type { z } from 'zod'
import type { DaySheet, Now, Minute, Day } from '@/lib/booking'
import type * as schema from './schema'

export type Salon = z.infer<typeof schema.salonSchema>
export type Service = z.infer<typeof schema.serviceSchema>
export type Style = z.infer<typeof schema.styleSchema>
export type Length = z.infer<typeof schema.lengthSchema>
export type Kind = z.infer<typeof schema.kindSchema>
export type DesignerInput = z.infer<typeof schema.designerSchema>
export type QuestionInput = z.infer<typeof schema.questionSchema>
export type BookingInput = z.infer<typeof schema.bookingSchema>
export type BookingStatus = z.infer<typeof schema.bookingStatus>

/** 손님 화면의 디자이너 */
export type Designer = Omit<DesignerInput, 'active'> & { id: string; slug: string }
export type Question = QuestionInput & { id: string }
/** 손님 화면이 쓰는 내용 전부. 디자이너 수가 적어 한 번에 읽는다. */
export type SalonView = { salon: Salon; designers: Designer[]; questions: Question[] }

/** 예약을 받는 날까지 디자이너마다의 하루. 누가 예약했는지는 담지 않는다. */
export type VisitCalendar = { now: Now; designers: Record<string, DaySheet[]> }

export type Booking = {
  id: string
  code: string
  designerId: string
  designerName: string
  /** 고른 스타일 이름. 시술로만 골랐으면 빈 글자다. */
  style: string
  /** 단발, 긴 머리 */
  length: string
  services: string[]
  day: Day
  start: Minute
  /** 시술에 걸리는 시간. 정리 시간은 넣지 않는다. */
  minutes: number
  price: number
  name: string
  phone: string
  memo: string
  answers: { label: string; value: string }[]
  status: BookingStatus
  createdLabel: string
}
