import type { Booking, Designer, Length, Salon, Service, Style } from './types'

/** 한 번에 받을 일. 스타일에서 왔든 시술을 직접 골랐든 이 모양 하나로 다룬다. */
export type Work = { style: Style | null; length: Length; services: Service[]; minutes: number; price: number }

export const minutesOf = (service: Service, length: Length): number => service.minutes + (length === 'long' ? service.longer : 0)

/** 고른 시술의 시간과 값을 더한다. 없는 시술이 섞였거나 비었으면 null. 화면과 서버가 함께 쓴다. */
export function workOf(salon: Salon, pick: { styleId: string | null; length: Length; serviceIds: string[] }): Work | null {
  const style = pick.styleId === null ? null : salon.styles.find(({ id }) => id === pick.styleId)
  if (style === undefined) return null
  const length = style?.length ?? pick.length
  const ids = new Set(style?.serviceIds ?? pick.serviceIds)
  const services = salon.services.filter(({ id }) => ids.has(id))
  if (!services.length || services.length !== ids.size) return null
  return {
    style,
    length,
    services,
    minutes: services.reduce((sum, service) => sum + minutesOf(service, length), 0),
    price: services.reduce((sum, service) => sum + service.prices[length], 0),
  }
}
export const styleWork = (salon: Salon, style: Style): Work => workOf(salon, { styleId: style.id, length: style.length, serviceIds: [] })!

/** 이 디자이너가 맡을 수 있는 일인지. 스타일은 잘한다고 적은 것만, 시술은 모두 할 때만 맡는다. */
export const canDo = ({ styleIds, serviceIds }: Pick<Designer, 'styleIds' | 'serviceIds'>, { style, services }: Work): boolean =>
  (!style || styleIds.includes(style.id)) && services.every(({ id }) => serviceIds.includes(id))

export const servicesLabel = (services: { name: string }[]): string => services.map(({ name }) => name).join(' + ')
export const workName = ({ style, services }: Work): string => style?.name ?? servicesLabel(services)
export const bookingName = ({ style, services }: Pick<Booking, 'style' | 'services'>): string => style || services.join(' + ')

/** 210 → 3시간 30분 */
export function spanLabel(minutes: number): string {
  const [hours, rest] = [Math.floor(minutes / 60), minutes % 60]
  return [hours && `${hours}시간`, rest && `${rest}분`].filter(Boolean).join(' ')
}
export const won = (price: number): string => `${price.toLocaleString('ko-KR')}원`
