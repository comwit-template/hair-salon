import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { userEvent, within } from 'storybook/test'
import Styles from '../../../src/services/app/page/styles'

const meta = {
  id: 'app-styles',
  title: '사용자/스타일',
  component: Styles,
  parameters: { nextjs: { navigation: { pathname: '/styles' } } },
} satisfies Meta<typeof Styles>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Filtered: Story = {
  name: '길이로 좁히기',
  play: async ({ canvasElement }) => {
    await userEvent.click(await within(canvasElement).findByRole('radio', { name: '긴 머리' }))
  },
}
