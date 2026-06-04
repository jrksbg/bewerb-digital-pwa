import Link from 'next/link';
import { cookies } from 'next/headers';
import { Altersklasse } from '@/utils/enums';

export default async function SozialPage({ params }) {

  const cookieStore = await cookies()
  const { stationId } = await params

  /*const station = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tablets/stationen/${stationId}`, {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${cookieStore.get('app-token')?.value}`,
    },
  }).then(res => res.json())*/

  const gruppen = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tablets/gruppen`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${cookieStore.get('app-token')?.value}`,
    }
  }).then(response => response.json())

  //console.log(station)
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
              href={`/sozial/${stationId}/${gruppe.id}`}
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
          href={`/sozial`}
          type="button"
          className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
        >
          Zurück
        </Link>
      </div>
    </div>
  )

}