import Link from 'next/link';
import { cookies } from 'next/headers';
import { Altersklasse } from '@/utils/enums';

export default async function PraxisStationPage({params}) {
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

  const passendeStation =
    gruppe.altersklasse === Altersklasse.HELFI
      ? station.helfiPraxisstation
      : gruppe.altersklasse === Altersklasse.JUGEND1
        ? station.jugend1Praxisstation
        : station.jugend2Praxisstation

  return (
    <div>
      <div className="font-bold text-xl">
        Bewertungsposition auswählen
      </div>
      {
        passendeStation.bewerter.map((bewerter, index) => (
          <div key={bewerter.id} className="py-4">
            <Link
              href={`/praxis/${stationId}/${gruppenId}/${bewerter.id}`}
              type="button"
              className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
            >
              {
                index === 0
                  ? 'Hauptbewerter:in'
                  : `Bewerter:in ${index}`
              }
            </Link>
          </div>
        ))
      }
      <div className="py-4">
        <Link
          href={`/praxis/${stationId}`}
          type="button"
          className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
        >
          Zurück
        </Link>
      </div>
    </div>
  )
}