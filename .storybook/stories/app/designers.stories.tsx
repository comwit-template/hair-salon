import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Designers from '../../../src/services/app/page/designers'

const meta = {
  id: 'app-designers',
  title: '사용자/디자이너',
  component: Designers,
  parameters: { nextjs: { navigation: { pathname: '/designers' } } },
} satisfies Meta<typeof Designers>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
