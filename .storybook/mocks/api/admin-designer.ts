import { fn } from 'storybook/test'
import type { AdminDesignerAPI } from '../../../src/services/admin/api/designer'
import { data } from './admin-data'

export const adminDesigner = {
  findAll: fn<AdminDesignerAPI['findAll']>(async () => structuredClone(data.designers)),
  save: fn<AdminDesignerAPI['save']>(async (id, designer) => {
    if (id) data.designers = data.designers.map((item) => (item.id === id ? { ...designer, id } : item))
    else data.designers.push({ ...designer, id: `designer-${data.designers.length}` })
  }),
  reorder: fn<AdminDesignerAPI['reorder']>(async (ids) => {
    data.designers.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id))
  }),
} satisfies AdminDesignerAPI
