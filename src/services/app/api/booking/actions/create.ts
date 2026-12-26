'use server'

import { addDays, momentOf, startProblem } from '@/lib/booking'
import { bookingCode, bookingSchema, canDo, readAnswers, workOf } from '@/lib/salon'
import { ActionError, createAction } from '@/lib/utils'
import { bookableRange, salonAction, presentBooking, presentDesignerInput, readSalon, readSheets, visitLines } from '@/server/salon'
import { bookingRepository, questionRepository, resourceRepository } from '@/server/repository'
import type { BookingAPI } from '../types'

const HOUR = 60 * 60 * 1000
/** 한 번호로 한 시간에 받을 신청과, 홈페이지 전체가 한 시간에 받을 신청. */
const PER_PHONE = 5
const PER_SITE = 60

const _create: BookingAPI['create'] = (request) =>
  salonAction(async () => {
    const { designerId, styleId, length, serviceIds, day, start, minutes, price, agreed: _agreed, answers, ...person } = bookingSchema.parse(request)
    const [salon, resource, questions] = await Promise.all([
      readSalon(),
      resourceRepository.findById(designerId),
      questionRepository.findAll(),
    ])
    const work = workOf(salon, { styleId, length, serviceIds })
    if (!resource?.active || resource.unit !== 'time' || !work || !canDo(presentDesignerInput(resource, []), work))
      throw new ActionError('현재 예약할 수 없는 시술입니다. 다른 시술을 선택해 주세요.')
    // 시간과 값은 늘 서버에서 다시 더한다. 손님이 본 것과 다르면 받지 않는다.
    if (work.minutes !== minutes || work.price !== price) throw new ActionError('소요 시간이나 가격이 변경되었습니다. 예약 시간을 다시 선택해 주세요.')

    const { now, until } = bookableRange(salon)
    const sheet = day >= now.day && day < until ? (await readSheets(salon, [designerId], day, addDays(day, 1))).get(designerId)![0] : undefined
    const problem = startProblem(sheet, start, minutes, salon.booking, now)
    if (problem) throw new ActionError(problem)
    const read = readAnswers(questions, answers)
    if ('error' in read) throw new ActionError(read.error)

    const since = new Date(Date.now() - HOUR)
    const [samePhone, all] = await Promise.all([
      bookingRepository.countSince(since, person.phone),
      bookingRepository.countSince(since),
    ])
    if (samePhone >= PER_PHONE || all >= PER_SITE)
      throw new ActionError('현재 추가 신청을 받을 수 없습니다. 전화로 문의해 주세요.')

    // 위에서 비었는지 본 것은 안내를 위해서다. 겹침은 여기서 표의 기본 키가 막는다.
    const id = await bookingRepository.create('time', {
      ...person,
      code: bookingCode(),
      resourceId: designerId,
      startsAt: momentOf(day, start),
      endsAt: momentOf(day, start + minutes + salon.booking.buffer),
      people: 1,
      answers: JSON.stringify(read.answers),
      lines: visitLines(work),
      total: work.price,
    })
    if (!id) throw new ActionError('방금 다른 분이 같은 시간을 예약했습니다. 다른 시간을 선택해 주세요.')
    return presentBooking((await bookingRepository.findById(id))!)
  })

export const create = createAction(_create)
