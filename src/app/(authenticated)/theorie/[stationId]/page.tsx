import Link from 'next/link';
import { cookies } from 'next/headers';
import { Altersklasse } from '@/utils/enums';

export default async function TheoriePage({ params }) {

  const cookieStore = await cookies()
  const { stationId } = await params

  const station = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tablets/stationen/${stationId}`, {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${cookieStore.get('app-token')?.value}`,
    },
  }).then(res => res.json())

  console.log(station)

  return (
    <div>
      <div className="font-bold text-xl">
        Station auswählen
      </div>
      {
        station.helfiFragenkatalogId
          ? (
            <div className="py-4">
              <Link
                href={`/theorie/${stationId}/fragebogen/helfi`}
                type="button"
                className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
              >
                Helfi Fragebogen
              </Link>
            </div>
          )
          :null
      }

      {
        station.jugend1FragenkatalogId
          ? (
            <div className="py-4">
              <Link
                href={`/theorie/${stationId}/fragebogen/${Altersklasse.JUGEND1}`}
                type="button"
                className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
              >
                Jugend 1 Fragebogen
              </Link>
            </div>
          )
          :null
      }

      {
        station.jugend2FragenkatalogId
          ? (
            <div className="py-4">
              <Link
                href={`/theorie/${stationId}/fragebogen/${Altersklasse.JUGEND2}`}
                type="button"
                className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
              >
                Jugend 2 Fragebogen
              </Link>
            </div>
          )
          :null
      }

      <div className="py-4">
        <Link
          href={`/theorie`}
          type="button"
          className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
        >
          Zurück
        </Link>
      </div>
    </div>
  )
}