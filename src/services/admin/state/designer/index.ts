'use client'

export * from './types'

import { create } from '@comwit/state'
import { manageActions } from './actions/manage'
import { designer } from './model'
import type { AdminDesignerActions, AdminDesignerState } from './types'

export const useAdminDesigner = create<AdminDesignerState, AdminDesignerActions>(designer, { actions: [manageActions] })
