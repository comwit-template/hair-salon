'use client'

import { useSalon } from '@/services/app/state/salon'
import { DesignerRow } from './designer-row'
import { Hero } from './hero'
import { SalonNote } from './salon-note'
import { StyleFinder } from './style-finder'
import { VisitGuide } from './visit-guide'

export default function Home() {
  const salon = useSalon((state) => ({ view: state.view.suspend() }))
  if (!salon.view.data) return null
  const { salon: info, designers } = salon.view.data
  return (
    <>
      <Hero salon={info} designers={designers} />
      <StyleFinder salon={info} designers={designers} />
      <DesignerRow salon={info} designers={designers} />
      <SalonNote salon={info} />
      <VisitGuide salon={info} />
    </>
  )
}
