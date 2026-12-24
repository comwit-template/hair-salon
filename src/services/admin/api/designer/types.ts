import type { DesignerInput } from '@/lib/salon'

export type AdminDesigner = DesignerInput & { id: string }

export interface AdminDesignerAPI {
  /** 숨긴 디자이너까지 모두, 보이는 차례대로 */
  findAll: () => Promise<AdminDesigner[]>
  /** id 가 null 이면 새 디자이너를 맨 뒤에 만든다. */
  save: (id: string | null, designer: DesignerInput) => Promise<void>
  /** 보이는 차례를 바꾼다. */
  reorder: (ids: string[]) => Promise<void>
}
