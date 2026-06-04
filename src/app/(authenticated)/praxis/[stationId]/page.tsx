import Link from 'next/link';
import { cookies } from 'next/headers';

export default async function PraxisStationPage({params}) {
  const { stationId } = await params
  const cookieStore = await cookies()

  const gruppen = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tablets/gruppen`, {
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

  //const bewerter = station.bewerter.filter((bewerter) => bewerter.id == bewerterId)[0]
  //console.log(bewerter)

  console.log(gruppen)

  return (
    <div>
      <div className="font-bold text-xl">
        Gruppe auswählen
      </div>
      {
        gruppen.map((gruppe) => (
        <div key={gruppe.id} className="py-4">
          <Link
            href={`/praxis/${stationId}/${gruppe.id}`}
            type="button"
            className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
          >
            {gruppe.name} ({gruppe.jugendgruppe})
          </Link>
        </div>
        ))
      }
      <div className="py-4">
        <Link
          href={`/praxis`}
          type="button"
          className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
        >
          Zurück
        </Link>
      </div>
    </div>
  )
}