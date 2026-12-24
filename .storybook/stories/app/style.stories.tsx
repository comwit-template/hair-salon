import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { sampleData } from '../../../src/lib/sample-salon'
import StyleDetail from '../../../src/services/app/page/style'

const at = (slug: string) => ({ nextjs: { navigation: { pathname: `/styles/${slug}`, segments: [['slug', slug]] } } })
const meta = {
  id: 'app-style',
  title: '사용자/스타일 상세',
  component: StyleDetail,
  parameters: at(sampleData.salon.styles[0].id),
} satisfies Meta<typeof StyleDetail>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Missing: Story = { name: '없는 스타일', parameters: at('none') }
