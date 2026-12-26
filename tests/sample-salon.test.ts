import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'
import { sampleFiles } from '../scripts/seed/salon'
import { addDays, dayOf, momentOf } from '@/lib/booking'
import { canDo, DAY_NOTE, designerSchema, nextOpenDay, openings, questionSchema, salonSchema, styleWork, visitDays, visitTimes, workOf, type VisitPick } from '@/lib/salon'
import { sampleBooking, sampleCalendar, sampleSalonApi, sampleData } from '@/lib/sample-salon'
import { SETUP_PROMPT } from '@/lib/setup-prompt'

const { salon, designers, questions } = sampleData
/** 한 해 동안 며칠 간격으로 여러 시각에 열어 본다. */
const openDays = Array.from({ length: 53 }, (_, index) => new Date(Date.parse('2026-12-24T00:30:00Z') + index * 7.13 * 86_400_000))

describe('견본', () => {
  it('관리자 입력 한도 안에 있다', () => {
    expect(salonSchema.safeParse(salon).error).toBeUndefined()
    for (const { slug, ...designer } of designers) expect(designerSchema.safeParse(designer).error, slug).toBeUndefined()
    for (const { id, ...question } of questions) expect(questionSchema.safeParse(question).error, id).toBeUndefined()
  })
  it('쓰는 사진이 모두 있다', () => {
    expect(sampleFiles().filter((file) => !existsSync(`public${file}`))).toEqual([])
  })
  it('시술과 스타일마다 맡는 디자이너가 있고, 디자이너는 있는 것만 맡는다', () => {
    const [services, styles] = [salon.services.map(({ id }) => id), salon.styles.map(({ id }) => id)]
    for (const id of services) expect(designers.some(({ serviceIds }) => serviceIds.includes(id)), id).toBe(true)
    for (const style of salon.styles) expect(designers.some((designer) => canDo(designer, styleWork(salon, style))), style.id).toBe(true)
    for (const designer of designers) {
      expect(designer.serviceIds.filter((id) => !services.includes(id)), designer.slug).toEqual([])
      expect(designer.styleIds.filter((id) => !styles.includes(id)), designer.slug).toEqual([])
      // 잘한다고 적은 스타일의 시술은 모두 할 수 있어야 예약이 열린다.
      for (const id of designer.styleIds) expect(canDo(designer, styleWork(salon, salon.styles.find((style) => style.id === id)!)), `${designer.slug} ${id}`).toBe(true)
    }
  })
  it('효과를 약속하거나 지어낸 이력을 적지 않는다', () => {
    const words = JSON.stringify([salon, designers])
    expect(words.match(/손상 ?없|탈모|복구|재생|개선|후기|할인|이벤트|무료|최고|최초|유일|1위|수상|경력|\d+년 ?차/g)).toBeNull()
  })
  it('세팅 프롬프트가 어디서나 같은 글이고, 채울 빈칸이 줄마다 하나씩 있다', () => {
    // 인용 표시와 들여쓰기만 떼고 줄까지 비교한다.
    for (const file of ['README.md', 'AGENTS.md'])
      expect(readFileSync(file, 'utf8').replaceAll(/^ *> ?/gm, ''), file).toContain(SETUP_PROMPT)
    expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000)
    const blanks = SETUP_PROMPT.split('\n').filter((line) => line.endsWith(':')).length
    expect(blanks).toBeGreaterThanOrEqual(5)
    expect(blanks).toBeLessThanOrEqual(8)
  })
})

describe('견본 예약 현황', () => {
  it('언제 열어도 두 주 안에 가능한 날과 마감인 날이 함께 있다', async () => {
    const { designers: views } = await sampleSalonApi.find()
    for (const now of openDays) {
      const states = visitDays(salon, views, sampleCalendar(now)).slice(0, 14).map(({ state }) => state)
      expect(states.filter((state) => state === 'open').length, now.toISOString()).toBeGreaterThan(5)
      expect(states, now.toISOString()).toContain('full')
      expect(states, now.toISOString()).toContain('closed')
    }
  })
  it('같은 날은 언제 봐도 같은 모습이다', () => {
    const [early, late] = [sampleCalendar(new Date('2026-12-24T00:00:00Z')), sampleCalendar(new Date('2026-12-30T00:00:00Z'))]
    for (const [id, sheets] of Object.entries(late.designers))
      for (const sheet of sheets.slice(0, 40)) expect(sheet).toEqual(early.designers[id].find(({ day }) => day === sheet.day))
  })
})

describe('첫 화면과 예약 달력은 같은 날을 같은 말로 보여 준다', () => {
  it('무엇을 고르든 마감과 휴무는 첫 화면과 같고, 가능한 날에는 고를 시각이 반드시 있다', async () => {
    const { designers: views } = await sampleSalonApi.find()
    const works = [null, ...salon.styles.map((style) => styleWork(salon, style)), ...salon.services.map(({ id }) => workOf(salon, { styleId: null, length: 'long', serviceIds: [id] }))]
    const picks: VisitPick[] = works.flatMap((work) => [null, ...views].map((designer) => ({ work, designer })))
    for (const now of openDays.slice(0, 4)) {
      const calendar = sampleCalendar(now)
      const home = visitDays(salon, views, calendar)
      for (const pick of picks) {
        const page = visitDays(salon, views, calendar, pick)
        expect(page.map(({ day }) => day)).toEqual(home.map(({ day }) => day))
        page.forEach(({ day, state }, index) => {
          const seen = home[index].state
          if (seen !== 'open' || state !== 'away') expect(DAY_NOTE[state], day).toBe(DAY_NOTE[seen])
          expect(visitTimes(salon, views, calendar, pick, day).length > 0, `${day} ${state}`).toBe(state === 'open')
        })
      }
    }
  })
  it('첫 화면에 적는 디자이너와 시각이 그대로 예약된다', async () => {
    const { designers: views } = await sampleSalonApi.find()
    for (const now of openDays) {
      const calendar = sampleCalendar(now)
      const { day, list } = nextOpenDay(salon, views, calendar)!
      expect(day).toBe(visitDays(salon, views, calendar).find(({ state }) => state === 'open')!.day)
      expect(list.length, now.toISOString()).toBeGreaterThan(0)
      for (const { designer, start } of list) expect(visitTimes(salon, views, calendar, { work: null, designer }, day)[0].start).toBe(start)
    }
  })
  it('스타일마다 맡는 디자이너의 가장 가까운 시각이 두 주 안에 있고, 걸리는 시간이 통째로 비어 있다', async () => {
    const { designers: views } = await sampleSalonApi.find()
    for (const now of openDays.slice(0, 12)) {
      const calendar = sampleCalendar(now)
      for (const style of salon.styles) {
        const work = styleWork(salon, style)
        const found = openings(salon, views, calendar, work)
        expect(found.length, style.id).toBeGreaterThan(0)
        expect(found.some(({ day }) => day <= addDays(calendar.now.day, 14)), `${style.id} ${calendar.now.day}`).toBe(true)
        for (const { designer, day, starts } of found) {
          expect(canDo(designer, work)).toBe(true)
          const { windows, busy } = calendar.designers[designer.id].find((sheet) => sheet.day === day)!
          for (const start of starts) {
            expect(windows.some(([from, to]) => from <= start && start + work.minutes <= to)).toBe(true)
            expect(busy.every(([from, to]) => to <= start || start + work.minutes <= from)).toBe(true)
          }
        }
      }
    }
  })
  it('화면은 하루의 상태를 직접 계산하지 않는다', () => {
    const read = (file: string) => readFileSync(`src/services/app/${file}`, 'utf8')
    expect(read('page/home/hero.tsx')).toContain('nextOpenDay(salon, designers, calendar)')
    expect(read('page/reserve/use-draft.ts')).toContain('visitDays(salon, designers, calendar')
    for (const file of ['page/home/hero.tsx', 'page/reserve/use-draft.ts', '_components/visit-calendar.tsx', '_components/style-booking.tsx', 'page/reserve/time-step.tsx'])
      expect(read(file), file).not.toMatch(/dayState|startsOn|'마감'|'휴무'/)
  })
})

describe('견본 예약', () => {
  it('브라우저 저장이 막혀도 신청, 찾기, 취소가 이어지고 신청한 시각이 찬다', async () => {
    const { salon: info, designers: views, questions: asked } = await sampleSalonApi.find()
    const work = styleWork(info, info.styles.find(({ serviceIds }) => serviceIds.length > 1) ?? info.styles[0])
    const times = async () => {
      const calendar = await sampleBooking.calendar()
      const { day } = visitDays(info, views, calendar, { work, designer: null }).slice(1).find(({ state }) => state === 'open')!
      return { day, times: visitTimes(info, views, calendar, { work, designer: null }, day) }
    }
    const before = await times()
    const [{ start, designer }] = before.times
    const input = {
      designerId: designer.id, styleId: work.style!.id, length: work.length, serviceIds: work.services.map(({ id }) => id), day: before.day, start, minutes: work.minutes, price: work.price, name: '김결', phone: '01000000000', memo: '',
      answers: Object.fromEntries(asked.filter(({ required }) => required).map(({ id, options }) => [id, options[0]])), agreed: true as const,
    }
    const made = await sampleBooking.create(input)
    expect(made).toMatchObject({ designerName: designer.name, style: work.style!.name, status: 'requested', phone: '010-0000-0000', minutes: work.minutes, price: work.price })
    await expect(sampleBooking.create(input)).rejects.toThrow('방금 예약이 마감')
    // 시술과 정리 시간이 끝나는 시각까지 그 디자이너의 칸이 찬다.
    const sheet = (await sampleBooking.calendar()).designers[designer.id].find(({ day }) => day === before.day)!
    const until = start + work.minutes + info.booking.buffer
    expect(dayOf(momentOf(before.day, until))).toBe(before.day)
    expect(sheet.busy.some(([from, to]) => from <= start && until <= to)).toBe(true)
    expect(await sampleBooking.find(made.code, '010-0000-0000')).toEqual(made)
    expect(await sampleBooking.cancel(made.code, made.phone)).toMatchObject({ status: 'cancelled' })
    await expect(sampleBooking.create(input)).resolves.toBeTruthy()
  })
  it('맡지 않는 스타일, 바뀐 시간과 값, 동의하지 않은 신청을 받지 않는다', async () => {
    const [designer] = designers
    const works = salon.styles.map((style) => styleWork(salon, style))
    const [mine, other] = [works.find((work) => canDo(designer, work))!, works.find((work) => !canDo(designer, work))!]
    const input = (work: typeof mine) => ({
      designerId: designer.slug, styleId: work.style!.id, length: work.length, serviceIds: work.services.map(({ id }) => id), day: addDays('2026-12-24', 3), start: 660, minutes: work.minutes, price: work.price,
      name: '김결', phone: '01000000000', memo: '', answers: {}, agreed: true as const,
    })
    await expect(sampleBooking.create(input(other))).rejects.toThrow('예약할 수 없는 시술')
    await expect(sampleBooking.create({ ...input(mine), minutes: 10 })).rejects.toThrow('시간이나 가격이 변경되었습니다')
    await expect(sampleBooking.create({ ...input(mine), price: 0 })).rejects.toThrow('시간이나 가격이 변경되었습니다')
    await expect(sampleBooking.create({ ...input(mine), agreed: false as true })).rejects.toThrow('개인정보')
  })
  it('아무 데도 요청을 보내지 않는다', async () => {
    const fetch = vi.spyOn(globalThis, 'fetch')
    await sampleSalonApi.find()
    await sampleBooking.calendar()
    expect(fetch).not.toHaveBeenCalled()
  })
})
