'use server'

import { z } from 'zod'
import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth'
import { resourceRepository } from '@/server/repository'
import { recordId, salonAction } from '@/server/salon'
import type { AdminDesignerAPI } from '../types'

const _reorder: AdminDesignerAPI['reorder'] = (ids) =>
  salonAction(async () => {
    await requireAdmin()
    await resourceRepository.reorder(z.array(recordId).max(100).parse(ids))
  })

export const reorder = createAction(_reorder)
