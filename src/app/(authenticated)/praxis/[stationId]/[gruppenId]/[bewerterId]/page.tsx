import { Altersklasse } from '@/utils/enums';
import Link from 'next/link';
import Bewertungsbogen from '@/app/(authenticated)/praxis/[stationId]/[gruppenId]/Bewertungsbogen.component';
import { cookies } from 'next/headers';

export default async function PraxisStationPage({params}) {
  const { stationId, bewerterId, gruppenId } = await params
  const cookieStore = await cookies()

  const gruppe = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tablets/gruppen/${gruppenId}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${cookieStore.get('app-token')?.value}`,
    }
  }).then(response => response.json())


  const station = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tablets/stationen/${stationId}`, {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${cookieStore.get('app-token')?.value}`,
    },
  }).then(res => res.json())

  console.log(station)

  const passendeStation =
    gruppe.altersklasse === Altersklasse.HELFI
      ? station.helfiPraxisstation
      : gruppe.altersklasse === Altersklasse.JUGEND1
        ? station.jugend1Praxisstation
        : station.jugend2Praxisstation

  const bewerter = passendeStation.bewerter.filter((bewerter) => bewerter.id == bewerterId)[0]
  console.log(bewerter)

  console.log(gruppe)

  if (!bewerter) {
    return (
      <div>
        <div>Nicht relevant für Helfi</div>
        <div>
          <Link
            href={`/praxis/${stationId}/${bewerter.id}`}
            type="button"
            className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
          >
            Zur Gruppenauswahl
          </Link>
        </div>
      </div>
    )
  }

  return (
    <Bewertungsbogen bewerter={bewerter} gruppe={gruppe} station={station} />
  )
}