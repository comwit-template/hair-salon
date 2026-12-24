import type { Query } from '@comwit/state'
import type { DesignerInput } from '@/lib/salon'
import type { AdminDesigner } from '@/services/admin/api/designer'

export type { AdminDesigner } from '@/services/admin/api/designer'
export type AdminDesignerState = { designers: Query<AdminDesigner[]>; busy: boolean }
export type AdminDesignerActions = {
  /** 저장하면 true. 실패하면 까닭을 알리고 false. */
  save(id: string | null, designer: DesignerInput): Promise<boolean>
  reorder(ids: string[]): Promise<void>
}
