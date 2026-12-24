import { sampleData } from '@/lib/sample-salon'

/** 예약 규칙 테스트가 쓰는 살롱. 견본을 우리 살롱으로 바꿔도 규칙 테스트는 그대로 돈다. */
const at = (hour: number) => hour * 60
const service = (id: string, kind: 'cut' | 'perm', minutes: number, price: number, longer = 0) => ({ ...sampleData.salon.services[0], id, name: id, kind, minutes, longer, prices: { short: price, medium: price, long: price * 2, men: price } })
const style = (id: string, name: string, length: 'short' | 'long', serviceIds: string[]) => ({ ...sampleData.salon.styles[0], id, name, length, serviceIds })
const designer = (slug: string, name: string, from: number, to: number, serviceIds: string[], styleIds: string[]): (typeof sampleData.designers)[number] => ({
  ...sampleData.designers[0],
  slug,
  name,
  serviceIds,
  styleIds,
  week: Array.from({ length: 7 }, () => ({ open: true, opensAt: at(from), closesAt: at(to) })),
  active: true,
})
/**
 * 날마다 9시부터 18시까지, 점심 13–14시. 가는 종일, 나는 오후만 본다. 긴 시술은 가만 맡는다.
 * 긴 머리에는 긴 시술이 20분 더 걸리고 값이 두 배다. 물결은 짧은 시술과 긴 시술을 이어서 한다.
 */
export const salonFixture: typeof sampleData = {
  salon: {
    ...sampleData.salon,
    services: [service('짧은 시술', 'cut', 20, 10_000), service('긴 시술', 'perm', 60, 50_000, 20)],
    styles: [style('plain', '단정', 'short', ['짧은 시술']), style('ripple', '물결', 'long', ['짧은 시술', '긴 시술'])],
    hours: {
      week: Array.from({ length: 7 }, () => ({ open: true, opensAt: at(9), closesAt: at(18), lunch: true })),
      lunch: { from: at(13), to: at(14) },
      closures: [],
    },
    booking: { step: 30, buffer: 10, lead: 60, months: 2 },
  },
  designers: [designer('ga', '가선생', 9, 18, ['짧은 시술', '긴 시술'], ['plain', 'ripple']), designer('na', '나선생', 14, 18, ['짧은 시술'], ['plain'])],
  questions: [
    { id: 'first', label: '처음이세요?', kind: 'choice', options: ['네', '아니요'], required: true },
    { id: 'history', label: '최근에 한 것', kind: 'text', options: [], required: false },
  ],
}
