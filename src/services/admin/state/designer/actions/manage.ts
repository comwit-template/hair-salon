import { action } from '@comwit/state'
import { toast } from '@/lib/components/ui/toast'
import type { DesignerInput } from '@/lib/salon'
import { adminDesigner } from '@/services/admin/api/designer'
import { toastError } from '../../reason'
import { designer } from '../model'
import type { AdminDesignerActions } from '../types'

export const manageActions = action<AdminDesignerActions>(({ state }) => {
  class ManageActions {
    private model = state(designer)

    async save(id: string | null, input: DesignerInput) {
      if (this.model.busy) return false
      this.model.busy = true
      try {
        await adminDesigner.save(id, input)
        await this.model.designers.refetch()
        toast.success('저장했어요. 사이트에 바로 보여요.')
        return true
      } catch (error) {
        toastError(error)
        return false
      } finally {
        this.model.busy = false
      }
    }

    async reorder(ids: string[]) {
      try {
        await adminDesigner.reorder(ids)
      } catch (error) {
        toastError(error)
      }
      await this.model.designers.refetch()
    }
  }
  return new ManageActions()
})
