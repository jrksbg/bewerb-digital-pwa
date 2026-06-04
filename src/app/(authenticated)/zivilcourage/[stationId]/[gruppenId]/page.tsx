import Link from 'next/link';
import { cookies } from 'next/headers';
import { Altersklasse } from '@/utils/enums';
import HelfiBewertungsbogen
  from '@/app/(authenticated)/zivilcourage/[stationId]/[gruppenId]/HelfiBewertungsbogen.component';
import JugendBewertungsbogen
  from '@/app/(authenticated)/zivilcourage/[stationId]/[gruppenId]/JugendBewertungsbogen.component';

export default async function SozialPage({ params }) {

  const { stationId, gruppenId } = await params
  const cookieStore = await cookies()

  const station = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tablets/stationen/${stationId}`, {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${cookieStore.get('app-token')?.value}`,
    },
  }).then(res => res.json())

  const gruppe = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tablets/gruppen/${gruppenId}`, {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${cookieStore.get('app-token')?.value}`,
    },
  }).then(res => res.json())

  console.log(gruppe)

  console.log(station)

  return (
    <div>
      {
        gruppe.altersklasse === Altersklasse.HELFI
          ? <HelfiBewertungsbogen gruppe={gruppe} station={station} />
          : <JugendBewertungsbogen gruppe={gruppe} station={station} />
      }
    </div>
  )

}