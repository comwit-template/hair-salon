import type { ImageAsset } from '@/lib/image'
import type { Designer, DesignerInput, Length, QuestionInput, Salon, Style } from '@/lib/salon'

/** 견본 사진. 만든 방법은 docs/images.md 에 있다. 자리마다 비율이 정해져 있다. */
const photo = (width: number, height: number) => (name: string): ImageAsset => ({ url: `/salon/${name}.webp`, width, height, thumb: `/salon/${name}-s.webp` })
const wide = photo(1536, 1024)
/** 세로 4:5. 스타일의 앞·옆 */
const card = photo(1024, 1280)
/** 세로 3:4. 디자이너 */
const portrait = photo(1024, 1365)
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
    style('wave', '굵은 웨이브', 'long', ['cut', 'digital'], '귀 아래부터 크게 말아 어깨 위에서 풀리는 긴 웨이브예요.', '반쯤 말린 뒤 손가락으로 두 번 말아 쥐었다가 그대로 식혀 주세요.'),
    style('bob', '블런트 단발', 'short', ['cut'], '턱선에서 한 번에 자른 끝이 또렷한 단발이에요.', '뿌리부터 아래로 바람을 보내 말리면 끝이 안으로 모여요.'),
    style('redmid', '레드브라운 미디', 'medium', ['cut', 'color'], '빛을 받으면 붉은 기가 도는 어깨 길이예요.', '처음 며칠은 미지근한 물로 감아 주세요. 붉은 색은 먼저 빠져요.'),
    style('leaf', '리프컷', 'men', ['cut'], '가운데에 가깝게 나눈 앞머리가 눈 옆으로 떨어져요.', '젖었을 때 가르마 반대쪽으로 넘겨 말린 뒤 돌려놓으면 볼륨이 남아요.'),
    style('hush', '허쉬컷', 'medium', ['cut'], '얼굴 둘레에 층을 여러 번 내서 가볍게 흩어져요.', '끝에만 가벼운 오일을 바르고 손으로 털어 말려 주세요.'),
    style('copper', '코퍼 그러데이션', 'long', ['cut', 'highlight'], '뿌리는 어둡게 두고 끝으로 갈수록 구릿빛이 돌아요.', '뿌리를 다시 물들이지 않아도 길어진 자리가 자연스럽게 이어져요.'),
    style('airbob', '에어 보브 펌', 'short', ['cut', 'volume'], '귀와 턱 사이 길이에 공기를 넣은 듯 가볍게 말았어요.', '물을 뿌리고 손으로 쥐었다 놓기만 해도 모양이 돌아와요.'),
    style('partperm', '가르마 펌', 'men', ['cut', 'volume'], '이마를 드러내고 옆으로 넘기는 부드러운 결이에요.', '넘길 방향으로 뿌리를 세워 말리고 왁스는 손톱만큼만 써요.'),
    style('layer', '롱 레이어드', 'long', ['cut'], '턱에서 시작한 층이 가슴까지 길게 내려와요.', '턱 옆의 층만 바깥으로 살짝 말면 하루 종일 얼굴에 붙지 않아요.'),
    style('chinbob', '코퍼 보브', 'short', ['cut', 'color'], '한쪽을 귀 뒤로 넘기는 턱 길이의 구릿빛 보브예요.', '넘긴 쪽을 먼저 말려 자리를 잡아 주세요.'),
    style('ccurl', 'C컬 중단발', 'medium', ['cut', 'digital'], '끝만 한 번 안으로 말아 어깨에 닿아도 뻗치지 않아요.', '끝을 안쪽으로 감아쥐고 찬 바람으로 마무리해 주세요.'),
    style('crop', '크롭컷', 'men', ['cut'], '앞머리를 짧게 자르고 옆을 깨끗이 정리했어요.', '감고 털어 말리면 끝나요. 한 달쯤 지나면 옆을 다듬어 주세요.'),
  ],
  services: [
    { id: 'cut', name: '커트', kind: 'cut', line: '감고 말리는 시간까지예요.', minutes: 50, longer: 0, prices: prices(44, 44, 44, 33) },
    { id: 'fringe', name: '앞머리 커트', kind: 'cut', line: '앞머리만 다듬어요.', minutes: 20, longer: 0, prices: prices(11, 11, 11, 11) },
    { id: 'digital', name: '디지털 펌', kind: 'perm', line: '열로 굵은 결을 만들어요.', minutes: 130, longer: 30, prices: prices(132, 154, 187, 110) },
    { id: 'volume', name: '볼륨 펌', kind: 'perm', line: '뿌리와 겉머리에 볼륨을 넣어요.', minutes: 90, longer: 20, prices: prices(110, 121, 143, 88) },
    { id: 'straight', name: '매직 스트레이트', kind: 'perm', line: '곱슬거리는 결을 곧게 펴요.', minutes: 140, longer: 40, prices: prices(143, 165, 198, 121) },
    { id: 'color', name: '전체 염색', kind: 'color', line: '뿌리부터 끝까지 한 가지 색으로 해요.', minutes: 90, longer: 30, prices: prices(88, 110, 143, 77) },
    { id: 'root', name: '뿌리 염색', kind: 'color', line: '새로 자란 자리만 색을 맞춰요.', minutes: 70, longer: 0, prices: prices(66, 66, 66, 55) },
    { id: 'highlight', name: '하이라이트', kind: 'color', line: '가닥을 나누어 색에 깊이를 줘요.', minutes: 150, longer: 30, prices: prices(154, 187, 231, 132) },
    { id: 'treatment', name: '트리트먼트', kind: 'care', line: '감은 뒤에 바르고 헹궈요.', minutes: 30, longer: 10, prices: prices(44, 55, 66, 33) },
  ],
  priceNote: '모두 견본 가격이에요. 숱이나 지금 머리 상태에 따라 달라지면 시작하기 전에 말씀드려요.',
  priceImage: wide('strand'),
  priceMobileImage: card('strand-m'),
  note: {
    title: '자르기 전에\n말리는 법부터 물어봐요',
    text: '아침에 쓰는 시간, 자주 묶는지, 가르마가 어느 쪽인지. 집에서도 이어지는 머리를 먼저 정하고 가위를 들어요.',
    image: wide('cutting'),
    mobileImage: card('cutting-m'),
  },
  space: [
    { name: '자르는 자리', text: '의자는 세 개뿐이고 사이를 넓게 두었어요.', image: wide('room') },
    { name: '감는 자리', text: '커튼을 치면 옆 소리가 줄어요.', image: wide('wash') },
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
    { title: '머리는 그대로 오세요', text: '평소처럼 말린 모습을 봐야 자를 곳이 보여요. 묶은 자국도 괜찮아요.' },
    { title: '염색약이 맞지 않은 적이 있으면', text: '예약하기 전에 전화로 먼저 알려 주세요. 다른 방법이 있는지 함께 볼게요.' },
    { title: '늦으면 전화 주세요', text: '15분이 지나면 다음 분 시간이 밀려요. 전화를 주시면 가까운 시각으로 옮겨 드려요.' },
  ],
  location: {
    address: '○○시 ○○구 회벽길 17, 1층 (견본 주소)',
    map: wide('map'),
    mapUrl: '',
    x: 46,
    y: 40,
    image: wide('door'),
    guides: [
      { title: '지하철', text: '○○역 2번 출구로 나와 두 번째 골목에서 오른쪽이에요. 걸어서 6분쯤 걸려요.' },
      { title: '차', text: '가게 앞에는 세울 수 없어요. 골목 끝의 공영 주차장을 써 주세요.' },
    ],
  },
  contact: { phone: '010-0000-0000', email: '', owner: '홍길동', businessNumber: '000-00-00000', instagram: '' },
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
    line: '선이 분명한 단발을 좋아해요.',
    intro: '짧은 머리와 붉은 계열의 색을 주로 해요. 처음 오시면 자르기 전에 마른 머리를 오래 봐요.',
    photo: portrait('yoon'),
    serviceIds: ['cut', 'fringe', 'color', 'root', 'highlight', 'treatment', 'volume'],
    styleIds: ['bob', 'chinbob', 'airbob', 'redmid', 'copper', 'layer'],
    week: week({ 2: day, 3: day, 5: day, 6: saturday }),
    active: true,
  },
  {
    slug: 'do',
    name: '도하준',
    role: '디자이너',
    line: '층을 내고 흩트리는 일을 해요.',
    intro: '허쉬컷과 레이어드, 남자 머리를 맡아요. 말리는 데 5분이 넘지 않는 모양을 같이 찾아요.',
    photo: portrait('do'),
    serviceIds: ['cut', 'fringe', 'volume', 'digital', 'straight', 'treatment'],
    styleIds: ['hush', 'layer', 'leaf', 'partperm', 'crop', 'airbob', 'ccurl', 'wave'],
    week: week({ 2: late, 4: late, 5: late, 6: saturday, 0: sunday }),
    active: true,
  },
  {
    slug: 'ha',
    name: '하유나',
    role: '디자이너',
    line: '긴 머리의 색과 결을 맡아요.',
    intro: '굵은 웨이브와 그러데이션을 자주 해요. 길이를 남기고 싶으면 어디까지 자를지부터 정해요.',
    photo: portrait('ha'),
    serviceIds: ['cut', 'digital', 'volume', 'straight', 'color', 'root', 'highlight', 'treatment'],
    styleIds: ['wave', 'copper', 'redmid', 'ccurl', 'layer', 'chinbob'],
    week: week({ 3: day, 4: day, 5: late, 6: saturday, 0: sunday }),
    active: true,
  },
  {
    slug: 'ji',
    name: '지석호',
    role: '디자이너',
    line: '짧은 머리를 짧은 시간에 마쳐요.',
    intro: '크롭컷과 리프컷, 가르마 펌을 해요. 옆과 뒤의 길이를 적어 두고 다음에도 똑같이 맞춰요.',
    photo: portrait('ji'),
    serviceIds: ['cut', 'fringe', 'volume', 'color', 'root', 'treatment'],
    styleIds: ['leaf', 'partperm', 'crop', 'bob', 'hush'],
    week: week({ 2: day, 3: late, 4: day, 6: saturday, 0: sunday }),
    active: true,
  },
]

export const questions: (QuestionInput & { id: string })[] = [
  { id: 'first', label: '오번은 처음이세요?', kind: 'choice', options: ['처음이에요', '다녀간 적 있어요'], required: true },
  { id: 'history', label: '최근 1년 안에 한 것', kind: 'choice', options: ['없어요', '펌', '염색', '탈색'], required: false },
]
