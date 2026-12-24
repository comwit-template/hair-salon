'use server'

import { dayLabel, kstToday, workSpans } from '@/lib/booking'
import { designerSchema } from '@/lib/salon'
import { ActionError, createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { assertUploaded, salonAction, readSalon, recordId, toResource } from '@/server/salon'
import { bookingRepository, resourceRepository } from '@/server/repository'
import type { AdminDesignerAPI } from '../types'

const _save: AdminDesignerAPI['save'] = (id, designer) =>
  salonAction(async () => {
    await requireAdmin()
    const parsed = designerSchema.parse(designer)
    assertUploaded(parsed)
    const { input, rates } = toResource(parsed)
    if (id === null) {
      await resourceRepository.create(input, rates)
      return
    }
    const designerId = recordId.parse(id)
    const upcoming = await bookingRepository.upcomingDays(kstToday(), designerId)
    if (!parsed.active && upcoming.length)
      throw new ActionError('남은 예약이 있는 디자이너이에요. 예약을 마치거나 취소한 뒤 숨겨 주세요.')
    if (upcoming.length) {
      const { hours } = await readSalon()
      const before = (await resourceRepository.findRates([designerId])).get(designerId)!
      const lost = upcoming.find((day) => workSpans(hours, before, day).length && !workSpans(hours, rates, day).length)
      if (lost) throw new ActionError(`${dayLabel(lost)}에 예약이 있어요. 예약을 옮기거나 취소한 뒤 쉬는 날로 바꿔 주세요.`)
    }
    if (!(await resourceRepository.update(designerId, input, rates))) throw new ActionError('디자이너를 찾지 못했어요.')
  })

export const save = createAction(_save)
