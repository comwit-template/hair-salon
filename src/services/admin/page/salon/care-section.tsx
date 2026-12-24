'use client'

import { Chip } from '@/lib/components/ui/chip'
import { KINDS, LENGTHS, type Kind, type Length, type Salon } from '@/lib/salon'
import { AdminSection, ImageField, NumberInput, PickChips, RowsEditor, TextInput } from '@/services/admin/_components'

const newId = () => crypto.randomUUID().slice(0, 8)
const lengths = Object.entries(LENGTHS) as [Length, string][]
const kinds = Object.entries(KINDS) as [Kind, string][]
const keyOf = <K extends string>(list: [K, string][], label: string): K => list.find(([, name]) => name === label)![0]

/** 시술과 스타일. 첫 화면의 스타일 고르기, 가격표, 예약이 모두 이 목록을 쓴다. */
export function CareSection({ salon, onChange }: { salon: Salon; onChange(change: Partial<Salon>): void }) {
  const { services, styles, hero } = salon
  return (
    <>
      <AdminSection title="시술과 가격" description="걸리는 시간만큼 예약표를 비워요. 함께 고른 시술은 시간과 값을 더해요.">
        <RowsEditor
          rows={services}
          noun="시술"
          blank={() => ({ id: newId(), name: '', kind: 'cut' as const, line: '', minutes: 60, longer: 0, prices: { short: 0, medium: 0, long: 0, men: 0 } })}
          onChange={(rows) => {
            const ids = new Set(rows.map(({ id }) => id))
            onChange({ services: rows, styles: styles.map((style) => ({ ...style, serviceIds: style.serviceIds.filter((id) => ids.has(id)) })) })
          }}
        >
          {(row, change) => (
            <>
              <TextInput label="이름" value={row.name} onChange={(name) => change({ name })} />
              <TextInput label="한 줄 설명" value={row.line} onChange={(line) => change({ line })} />
              <div className="sm:col-span-2"><PickChips label="갈래" options={Object.values(KINDS)} value={KINDS[row.kind]} onChange={(label) => change({ kind: keyOf(kinds, label) })} /></div>
              <NumberInput label="걸리는 시간" unit="분" value={row.minutes} onChange={(minutes) => change({ minutes })} />
              <NumberInput label="긴 머리에 더 걸리는 시간" unit="분" value={row.longer} onChange={(longer) => change({ longer })} />
              {lengths.map(([length, label]) => (
                <NumberInput key={length} label={`${label} 가격`} unit="원" value={row.prices[length]} onChange={(price) => change({ prices: { ...row.prices, [length]: price } })} />
              ))}
            </>
          )}
        </RowsEditor>
        <TextInput label="가격표 아래에 적는 말" multiline value={salon.priceNote} onChange={(priceNote) => onChange({ priceNote })} />
        <div className="flex flex-wrap gap-8">
          <ImageField label="가격 화면 사진 (가로 3:2, 왼쪽을 비워서)" image={salon.priceImage} onChange={(priceImage) => priceImage && onChange({ priceImage })} />
          <ImageField label="휴대폰 사진 (세로 4:5)" image={salon.priceMobileImage} onChange={(priceMobileImage) => priceMobileImage && onChange({ priceMobileImage })} />
        </div>
      </AdminSection>

      <AdminSection title="스타일" description="위에 있는 것부터 첫 화면에 보여요. 새 스타일을 넣으면 디자이너와 시간표에서 맡는 분을 골라 주세요.">
        <RowsEditor rows={styles} noun="스타일" blank={() => ({ id: newId(), name: '', line: '', length: 'medium' as const, serviceIds: [], care: '', front: styles[0]?.front ?? hero.mobileImage, side: styles[0]?.side ?? hero.mobileImage })} onChange={(rows) => onChange({ styles: rows })}>
          {(row, change) => (
            <>
              <TextInput label="이름" value={row.name} onChange={(name) => change({ name })} />
              <PickChips label="길이" options={Object.values(LENGTHS)} value={LENGTHS[row.length]} onChange={(label) => change({ length: keyOf(lengths, label) })} />
              <div className="sm:col-span-2"><TextInput label="한 줄 설명" value={row.line} onChange={(line) => change({ line })} /></div>
              <div role="group" aria-label="들어가는 시술" className="flex flex-wrap gap-2 sm:col-span-2">
                {services.map(({ id, name }) => {
                  const on = row.serviceIds.includes(id)
                  return (
                    <Chip key={id} variant="outline" selected={on} aria-pressed={on} onClick={() => change({ serviceIds: on ? row.serviceIds.filter((other) => other !== id) : [...row.serviceIds, id] })} className="h-10 px-4">
                      {name || '이름 없음'}
                    </Chip>
                  )
                })}
              </div>
              <div className="sm:col-span-2"><TextInput label="집에서 손질하는 법" multiline value={row.care} onChange={(care) => change({ care })} /></div>
              <ImageField label="앞모습 (세로 4:5)" image={row.front} onChange={(front) => front && change({ front })} />
              <ImageField label="옆모습 (세로 4:5)" image={row.side} onChange={(side) => side && change({ side })} />
            </>
          )}
        </RowsEditor>
      </AdminSection>
    </>
  )
}
