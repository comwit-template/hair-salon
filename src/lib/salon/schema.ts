import { z } from 'zod'
import { isDay } from '@/lib/booking/day'
import { formatPhone, isPhone } from '@/lib/booking/phone'

/**
 * 화면, 관리자 입력, DB, 견본이 함께 쓰는 내용의 모양과 입력 한도.
 * 새 칸은 여기에 먼저 더하고 관리자 입력 화면과 견본(`src/lib/sample-salon`)을 함께 고친다.
 */
const text = (max: number, name: string) =>
  z.string().trim().min(1, `${name} 칸을 채워 주세요.`).max(max, `${name} 칸은 ${max}자까지 쓸 수 있어요.`)
const optional = (max: number) => z.string().trim().max(max, `${max}자까지 쓸 수 있어요.`)
const link = z
  .string()
  .trim()
  .max(500)
  .refine((value) => !value || value.startsWith('https://'), 'https:// 로 시작하는 주소를 넣어 주세요.')
const percent = z.number().min(0).max(100)
/** 하루 안의 시각. 0시부터 센 분이고 10분 단위다. DB 의 한 칸이 10분이라 그보다 잘게 쓰지 않는다. */
const minute = z.number().int().min(0).max(1440).multipleOf(10, '시각은 10분 단위로 정해 주세요.')
const length = (min: number, max: number, name: string) =>
  z.number().int().min(min, `${name}은 ${min}분부터 정할 수 있어요.`).max(max, `${name}은 ${max}분까지 정할 수 있어요.`).multipleOf(10, `${name}은 10분 단위로 정해 주세요.`)
const itemId = z.string().min(1).max(40)

/** 사진 한 장. 자리마다 비율이 정해져 있으므로 새 사진도 견본과 같은 비율로 준비한다. */
export const imageSchema = z.object({
  url: z.string().min(1).max(500),
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: z.string().max(500).optional(),
})
const guides = (max: number) => z.array(z.object({ title: text(30, '제목'), text: text(300, '내용') })).max(max)

/** 머리 길이. 값과 걸리는 시간이 길이마다 다르고, 스타일도 이 넷으로 나눈다. */
export const LENGTHS = { short: '단발', medium: '중단발', long: '긴 머리', men: '남성' } as const
export const lengthSchema = z.enum(['short', 'medium', 'long', 'men'])
export const KINDS = { cut: '커트', perm: '펌', color: '컬러', care: '케어' } as const
export const kindSchema = z.enum(['cut', 'perm', 'color', 'care'])
const price = z.number().int('값은 원 단위로 적어 주세요.').min(0, '값은 0원부터 적을 수 있어요.').max(10_000_000, '값이 너무 커요.')

/** 시술 하나. 여러 개를 함께 고르면 시간과 값을 더해 한 예약으로 잡는다. */
export const serviceSchema = z.object({
  id: itemId,
  name: text(20, '시술 이름'),
  kind: kindSchema,
  line: optional(60),
  minutes: length(10, 300, '걸리는 시간'),
  /** 긴 머리일 때 더 걸리는 시간 */
  longer: length(0, 180, '긴 머리에 더 걸리는 시간'),
  prices: z.object({ short: price, medium: price, long: price, men: price }),
})
/** 스타일 하나. 고르면 길이와 시술이 함께 정해진다. */
export const styleSchema = z.object({
  id: itemId.regex(/^[a-z0-9-]+$/, '스타일 주소는 영어 소문자와 숫자로 적어 주세요.'),
  name: text(20, '스타일 이름'),
  line: text(80, '한 줄 설명'),
  length: lengthSchema,
  serviceIds: z.array(itemId).min(1, '스타일마다 시술을 하나 넘게 골라 주세요.').max(4, '시술은 넷까지 함께 고를 수 있어요.'),
  /** 집에서 말리고 손질하는 법 */
  care: optional(200),
  /** 같은 사람의 앞과 옆. 둘 다 세로 4:5 */
  front: imageSchema,
  side: imageSchema,
})

const weekHour = z
  .object({ open: z.boolean(), opensAt: minute, closesAt: minute, lunch: z.boolean() })
  .refine((hour) => !hour.open || hour.opensAt < hour.closesAt, '닫는 시각은 여는 시각보다 뒤여야 해요.')

/** 살롱 정보와 첫 화면. 한 벌만 있어서 JSON 하나로 저장한다. */
export const salonSchema = z
  .object({
    /** 크게 쓰는 영어 이름. 로고 글자다. */
    name: text(12, '영어 이름'),
    koreanName: text(20, '한글 이름'),
    /** 넓은 화면은 가로 3:2, 휴대폰은 세로 9:16. 화면을 가득 채운다. */
    hero: z.object({ text: optional(60), image: imageSchema, mobileImage: imageSchema }),
    styles: z.array(styleSchema).min(1, '스타일을 하나 넘게 적어 주세요.').max(60, '스타일은 예순 개까지 넣을 수 있어요.'),
    services: z.array(serviceSchema).min(1, '시술을 하나 넘게 적어 주세요.').max(40, '시술은 마흔 개까지 넣을 수 있어요.'),
    /** 가격표 아래에 적는 말 */
    priceNote: optional(200),
    /** 가격 화면 맨 위의 사진. 가로 3:2 와 세로 4:5. 왼쪽은 큰 글자가 놓이게 비어 있어야 한다. */
    priceImage: imageSchema,
    priceMobileImage: imageSchema,
    /** 홈 가운데의 큰 사진과 살롱의 말. 가로 3:2 와 세로 4:5 */
    note: z.object({ title: text(60, '큰 글'), text: optional(200), image: imageSchema, mobileImage: imageSchema }),
    /** 오시는 길에 놓는 공간 사진. 모두 가로 3:2 */
    space: z.array(z.object({ name: text(20, '이름'), text: optional(120), image: imageSchema })).max(8, '여덟 장까지 넣을 수 있어요.'),
    hours: z
      .object({
        week: z.array(weekHour).length(7),
        lunch: z.object({ from: minute, to: minute }),
        closures: z
          .array(
            z.object({
              day: z.string().refine((value) => isDay(value) || isDay(`2028-${value}`), '쉬는 날을 12-25 나 2027-02-08 처럼 적어 주세요.'),
              name: text(20, '쉬는 까닭'),
            }),
          )
          .max(80),
      })
      .refine(({ lunch }) => lunch.from < lunch.to, '점심이 끝나는 시각은 시작보다 뒤여야 해요.'),
    booking: z.object({
      step: length(10, 60, '시각 간격'),
      buffer: length(0, 60, '정리 시간'),
      lead: z.number().int().min(0).max(2880, '이틀 전까지 정할 수 있어요.'),
      months: z.number().int().min(1, '한 달부터 정할 수 있어요.').max(6, '여섯 달까지 정할 수 있어요.'),
    }),
    guides: guides(8),
    location: z.object({
      address: text(100, '주소'),
      map: imageSchema,
      mapUrl: link,
      x: percent,
      y: percent,
      image: imageSchema,
      guides: guides(6),
    }),
    contact: z.object({
      phone: text(20, '전화'),
      email: optional(80),
      owner: optional(20),
      businessNumber: optional(20),
      instagram: link,
    }),
  })
  .superRefine(({ services, styles }, context) => {
    const ids = new Set(services.map(({ id }) => id))
    if (ids.size !== services.length) context.addIssue({ code: 'custom', path: ['services'], message: '같은 시술이 두 번 들어 있어요.' })
    if (new Set(styles.map(({ id }) => id)).size !== styles.length) context.addIssue({ code: 'custom', path: ['styles'], message: '주소가 같은 스타일이 있어요. 하나를 바꿔 주세요.' })
    for (const style of styles)
      if (style.serviceIds.some((id) => !ids.has(id)))
        context.addIssue({ code: 'custom', path: ['styles'], message: `‘${style.name}’에 지운 시술이 남아 있어요. 다시 골라 주세요.` })
  })

/** 디자이너 한 명. 일하는 시간은 표의 칸으로, 소개와 사진은 JSON 으로 저장한다. */
export const designerSchema = z.object({
  name: text(20, '이름'),
  role: text(20, '직함'),
  line: text(60, '한 줄 소개'),
  intro: text(300, '소개'),
  /** 세로 3:4 */
  photo: imageSchema.nullable(),
  /** 하는 시술. 스타일을 맡으려면 그 스타일의 시술을 모두 해야 한다. */
  serviceIds: z.array(itemId).min(1, '하는 시술을 하나 넘게 골라 주세요.').max(40),
  /** 잘하는 스타일 */
  styleIds: z.array(itemId).max(60),
  /** 일요일부터 토요일까지 일하는 시간. 살롱이 쉬는 날은 살롱 정보에서 저절로 뺀다. */
  week: z
    .array(
      z
        .object({ open: z.boolean(), opensAt: minute, closesAt: minute })
        .refine((hour) => !hour.open || hour.opensAt < hour.closesAt, '끝나는 시각은 시작보다 뒤여야 해요.'),
    )
    .length(7),
  active: z.boolean(),
})

/** 예약할 때 더 묻는 것. 업종마다 다르므로 코드가 아니라 표에 둔다. */
export const questionSchema = z
  .object({
    label: text(40, '질문'),
    kind: z.enum(['choice', 'text']),
    options: z.array(text(30, '고를 것')).max(10),
    required: z.boolean(),
  })
  .refine((value) => value.kind === 'text' || value.options.length > 1, {
    path: ['options'],
    error: '고를 것을 둘 넘게 적어 주세요.',
  })
export const questionsSchema = z.array(questionSchema.and(z.object({ id: z.string().max(60).nullable() }))).max(8)

export const BOOKING_STATUS = { requested: '신청', confirmed: '확정', cancelled: '취소', done: '시술 완료' } as const
export const bookingStatus = z.enum(['requested', 'confirmed', 'cancelled', 'done'])

export const phoneSchema = z.string().transform(formatPhone).refine(isPhone, '전화번호를 확인해 주세요.')

export const bookingSchema = z.object({
  designerId: z.string().min(1).max(60),
  /** 사진으로 골랐으면 그 스타일. 길이와 시술은 스타일을 따른다. */
  styleId: itemId.nullable(),
  length: lengthSchema,
  serviceIds: z.array(itemId).min(1, '시술을 골라 주세요.').max(4, '한 번에 네 가지까지 받을 수 있어요.'),
  day: z.string().refine(isDay, '날짜를 골라 주세요.'),
  /** 시작하는 시각(0시부터 분) */
  start: minute,
  name: text(20, '이름'),
  phone: phoneSchema,
  memo: optional(300),
  answers: z.record(z.string().max(60), z.string().trim().max(200)),
  /** 고객이 본 시간과 값. 그 사이 바뀌었으면 받지 않고 다시 보여 준다. */
  minutes: z.number().int(),
  price: z.number().int(),
  agreed: z.literal(true, '개인정보 수집과 이용에 동의해 주세요.'),
})
/** 관리자가 바꿀 수 있는 상태. 첫 번째가 다음에 할 일이다. */
export const STATUS_MOVES: Record<keyof typeof BOOKING_STATUS, (keyof typeof BOOKING_STATUS)[]> = {
  requested: ['confirmed', 'cancelled'],
  confirmed: ['done', 'cancelled'],
  done: ['confirmed'],
  cancelled: ['requested'],
}
