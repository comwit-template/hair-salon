import type { ImageAsset } from '@/lib/image'
import type { Designer, DesignerInput, Length, QuestionInput, Salon, Style } from '@/lib/salon'

/** 견본 사진. 만든 방법은 docs/images.md 에 있다. 자리마다 비율이 정해져 있다. */
const photo = (width: number, height: number) => (name: string): ImageAsset => ({ url: `/salon/${name}.webp`, width, height, thumb: `/salon/${name}-s.webp` })
const wide = photo(1536, 1024)
/** 세로 4:5. 스타일의 앞·옆 */
const card = photo(1024, 1280)
/** 세로 9:16. 휴대폰 첫 화면 */
const phone = photo(864, 1536)
const at = (hour: number, minute = 0) => hour * 60 + minute

const prices = (short: number, medium: number, long: number, men: number) => ({ short: short * 1000, medium: medium * 1000, long: long * 1000, men: men * 1000 })
const style = (id: string, name: string, length: Length, serviceIds: string[], line: string, care: string): Style => ({
  id, name, length, serviceIds, line, care, front: card(`${id}-front`), side: card(`${id}-side`),
})

export const salon: Salon = {
  name: 'AUBURN',
  koreanName: '오번',
  hero: { text: '', image: wide('hero'), mobileImage: phone('hero-m') },
  styles: [
    style('wave', '굵은 웨이브', 'long', ['cut', 'digital'], '귀 아래부터 굵은 컬을 넣고 어깨선부터는 느슨하게 풉니다.', '반쯤 말린 뒤 손가락으로 두 번 말아 쥐었다가 그대로 식혀 주세요.'),
    style('bob', '블런트 단발', 'short', ['cut'], '턱선에 맞춰 끝을 일자로 자른 단발입니다.', '뿌리부터 아래로 바람을 보내 말리면 끝이 안으로 모여요.'),
    style('redmid', '레드브라운 미디', 'medium', ['cut', 'color'], '어깨 길이로 다듬고 모발 전체를 붉은 기가 도는 브라운으로 염색합니다.', '붉은색이 먼저 빠질 수 있어 처음 며칠은 미지근한 물로 감아 주세요.'),
    style('leaf', '리프컷', 'men', ['cut'], '가르마를 가운데에 가깝게 나누고 앞머리는 눈가까지 남깁니다.', '젖었을 때 가르마 반대쪽으로 넘겨 말린 뒤 돌려놓으면 볼륨이 남아요.'),
    style('hush', '허쉬컷', 'medium', ['cut'], '얼굴선을 따라 층을 내고 끝을 가볍게 다듬습니다.', '끝에만 가벼운 오일을 바르고 손으로 털어 말려 주세요.'),
    style('copper', '코퍼 그러데이션', 'long', ['cut', 'highlight'], '뿌리는 어둡게 남기고 끝으로 갈수록 구릿빛을 더합니다.', '뿌리를 어둡게 남겨 새로 자란 부분과 염색한 부분의 경계가 덜 눈에 띕니다.'),
    style('airbob', '에어 보브 펌', 'short', ['cut', 'volume'], '귀와 턱 사이 길이의 단발에 볼륨을 더하는 펌입니다.', '컬이 풀린 부분에 물을 살짝 뿌리고 손으로 쥐듯 말려 주세요.'),
    style('partperm', '가르마 펌', 'men', ['cut', 'volume'], '이마가 보이도록 앞머리에 옆으로 흐르는 컬을 넣습니다.', '넘길 방향으로 뿌리를 세워 말리고 왁스는 손톱만큼만 써요.'),
    style('layer', '롱 레이어드', 'long', ['cut'], '가슴까지 오는 길이는 살리고 턱선부터 층을 냅니다.', '얼굴에 닿는 머리는 턱선에서 바깥쪽으로 살짝 말아 주세요.'),
    style('chinbob', '코퍼 보브', 'short', ['cut', 'color'], '턱선에 맞춘 보브컷에 구릿빛을 더합니다.', '넘긴 쪽을 먼저 말려 자리를 잡아 주세요.'),
    style('ccurl', 'C컬 중단발', 'medium', ['cut', 'digital'], '어깨에 닿는 머리끝만 안쪽으로 한 번 말아 주는 펌입니다.', '끝을 안쪽으로 감아쥐고 찬 바람으로 마무리해 주세요.'),
    style('crop', '크롭컷', 'men', ['cut'], '앞머리를 짧게 자르고 옆머리를 깔끔하게 다듬습니다.', '손으로 털어 말리고 한 달쯤 지나 옆머리를 다듬어 주세요.'),
  ],
  services: [
    { id: 'cut', name: '커트', kind: 'cut', line: '샴푸와 드라이 시간 포함', minutes: 50, longer: 0, prices: prices(44, 44, 44, 33) },
    { id: 'fringe', name: '앞머리 커트', kind: 'cut', line: '앞머리만 다듬는 커트', minutes: 20, longer: 0, prices: prices(11, 11, 11, 11) },
    { id: 'digital', name: '디지털 펌', kind: 'perm', line: '열을 이용한 굵은 컬', minutes: 130, longer: 30, prices: prices(132, 154, 187, 110) },
    { id: 'volume', name: '볼륨 펌', kind: 'perm', line: '뿌리와 겉머리에 볼륨을 더하는 펌', minutes: 90, longer: 20, prices: prices(110, 121, 143, 88) },
    { id: 'straight', name: '매직 스트레이트', kind: 'perm', line: '곱슬머리를 곧게 펴는 시술', minutes: 140, longer: 40, prices: prices(143, 165, 198, 121) },
    { id: 'color', name: '전체 염색', kind: 'color', line: '뿌리부터 끝까지 한 가지 색으로 염색', minutes: 90, longer: 30, prices: prices(88, 110, 143, 77) },
    { id: 'root', name: '뿌리 염색', kind: 'color', line: '새로 자란 부분만 기존 색에 맞춰 염색', minutes: 70, longer: 0, prices: prices(66, 66, 66, 55) },
    { id: 'highlight', name: '하이라이트', kind: 'color', line: '가닥별로 밝기를 달리하는 부분 염색', minutes: 150, longer: 30, prices: prices(154, 187, 231, 132) },
    { id: 'treatment', name: '트리트먼트', kind: 'care', line: '샴푸 후 트리트먼트를 바르고 헹구는 모발 관리', minutes: 30, longer: 10, prices: prices(44, 55, 66, 33) },
  ],
  priceNote: '모발 상태나 머리숱에 따라 비용이 달라질 수 있습니다. 추가 비용은 시술 전에 안내합니다.',
  priceImage: wide('strand'),
  priceMobileImage: card('strand-m'),
  note: {
    title: '집에서 손질하는 방법에 맞춘 커트',
    text: '아침에 머리를 말리는 시간과 가르마 방향, 평소 머리를 묶는지에 따라 길이와 층을 함께 정합니다.',
    image: wide('cutting'),
    mobileImage: card('cutting-m'),
  },
  space: [
    { name: '시술 공간', text: '시술 의자 세 개를 넉넉한 간격으로 배치했습니다.', image: wide('room') },
    { name: '샴푸실', text: '커튼으로 옆자리와 구분합니다.', image: wide('wash') },
  ],
  hours: {
    week: [
      { open: true, opensAt: at(11), closesAt: at(19), lunch: false },
      { open: false, opensAt: at(11), closesAt: at(20), lunch: false },
      ...Array.from({ length: 3 }, () => ({ open: true, opensAt: at(11), closesAt: at(21), lunch: false })),
      { open: true, opensAt: at(11), closesAt: at(21), lunch: false },
      { open: true, opensAt: at(10), closesAt: at(20), lunch: false },
    ],
    lunch: { from: at(13), to: at(14) },
    closures: [{ day: '01-01', name: '새해 첫날' }],
  },
  booking: { step: 30, buffer: 10, lead: 60, months: 2 },
  guides: [
    { title: '방문 전 손질', text: '평소처럼 머리를 말리고 오시면 됩니다. 묶은 자국이 남아도 괜찮습니다.' },
    { title: '염색약에 불편을 겪은 경우', text: '예약 전 매장으로 전화해 주세요. 다른 시술 방법이 있는지 함께 확인합니다.' },
    { title: '방문이 늦어질 때', text: '15분 이상 늦으면 다음 예약에 영향을 줄 수 있습니다. 매장으로 전화하시면 가장 가까운 예약 가능 시간으로 변경해 드립니다.' },
  ],
  location: {
    address: '○○시 ○○구 회벽길 17, 1층',
    map: wide('map'),
    mapUrl: '',
    x: 46,
    y: 40,
    image: wide('door'),
    guides: [
      { title: '지하철', text: '○○역 2번 출구에서 걸어서 약 6분 거리입니다. 두 번째 골목에서 오른쪽으로 도세요.' },
      { title: '주차', text: '매장 앞에는 주차할 수 없습니다. 골목 끝에 공영 주차장이 있습니다.' },
    ],
  },
  contact: { phone: '010-0000-0000', email: '', owner: '', businessNumber: '', instagram: '' },
}

/** 일하는 요일과 시각. 하루를 빼먹으면 쉬는 날이다. 살롱이 쉬는 날은 위의 hours 에서 저절로 뺀다. */
const week = (days: Record<number, [from: number, to: number]>): DesignerInput['week'] =>
  Array.from({ length: 7 }, (_, index) => ({ open: index in days, opensAt: days[index]?.[0] ?? at(11), closesAt: days[index]?.[1] ?? at(20) }))
const [day, late, saturday, sunday]: [number, number][] = [[at(11), at(20)], [at(13), at(21)], [at(10), at(20)], [at(11), at(19)]]

export const designers: (DesignerInput & Pick<Designer, 'slug'>)[] = [
  {
    slug: 'yoon',
    name: '윤서진',
    role: '원장',
    line: '블런트 단발 · 레드브라운 염색',
    intro: '커트 전 마른 머리의 결을 살펴 단발 길이를 정합니다.',
    photo: null,
    serviceIds: ['cut', 'fringe', 'color', 'root', 'highlight', 'treatment', 'volume'],
    styleIds: ['bob', 'chinbob', 'airbob', 'redmid', 'copper', 'layer'],
    week: week({ 2: day, 3: day, 5: day, 6: saturday }),
    active: true,
  },
  {
    slug: 'do',
    name: '도하준',
    role: '디자이너',
    line: '허쉬컷 · 레이어드컷 · 남성 커트',
    intro: '평소 머리 말리는 시간에 맞춰 층을 얼마나 낼지 상의합니다.',
    photo: null,
    serviceIds: ['cut', 'fringe', 'volume', 'digital', 'straight', 'treatment'],
    styleIds: ['hush', 'layer', 'leaf', 'partperm', 'crop', 'airbob', 'ccurl', 'wave'],
    week: week({ 2: late, 4: late, 5: late, 6: saturday, 0: sunday }),
    active: true,
  },
  {
    slug: 'ha',
    name: '하유나',
    role: '디자이너',
    line: '긴 머리 웨이브 · 그러데이션 염색',
    intro: '긴 머리를 유지하고 싶다면 시술 전에 다듬을 길이부터 함께 정합니다.',
    photo: null,
    serviceIds: ['cut', 'digital', 'volume', 'straight', 'color', 'root', 'highlight', 'treatment'],
    styleIds: ['wave', 'copper', 'redmid', 'ccurl', 'layer', 'chinbob'],
    week: week({ 3: day, 4: day, 5: late, 6: saturday, 0: sunday }),
    active: true,
  },
  {
    slug: 'ji',
    name: '지석호',
    role: '디자이너',
    line: '크롭컷 · 리프컷 · 가르마 펌',
    intro: '다음 커트 때 참고할 수 있도록 옆머리와 뒷머리 길이를 기록합니다.',
    photo: null,
    serviceIds: ['cut', 'fringe', 'volume', 'color', 'root', 'treatment'],
    styleIds: ['leaf', 'partperm', 'crop', 'bob', 'hush'],
    week: week({ 2: day, 3: late, 4: day, 6: saturday, 0: sunday }),
    active: true,
  },
]

export const questions: (QuestionInput & { id: string })[] = [
  { id: 'first', label: '오번은 처음이세요?', kind: 'choice', options: ['처음이에요', '다녀간 적 있어요'], required: true },
  { id: 'history', label: '최근 1년 내 받은 시술', kind: 'choice', options: ['없어요', '펌', '염색', '탈색'], required: false },
]
