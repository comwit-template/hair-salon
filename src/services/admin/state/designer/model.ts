import { model, query } from '@comwit/state'
import { adminDesigner, type AdminDesigner } from '@/services/admin/api/designer'
import type { AdminDesignerState } from './types'

export const designer = model<AdminDesignerState>({
  designers: query<AdminDesigner[]>({ initialData: [], queryFn: () => adminDesigner.findAll() }),
  busy: false,
})
