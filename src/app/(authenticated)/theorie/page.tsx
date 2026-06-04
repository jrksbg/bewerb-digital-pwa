'use server'

import Link from 'next/link';
import { cookies } from 'next/headers';

export default async function PraxisPage() {
  const cookieStore = await cookies()

  const stationen = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tablets/theoriestationen`, {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${cookieStore.get('app-token')?.value}`,
    },
  }).then(res => res.json())

  console.log(stationen)

  return (
    <div>
      <div className="font-bold text-xl">
        Station auswählen
      </div>
      {
        stationen.map((station) => (
          <div key={station.id} className="py-4">
            <Link
              href={`/theorie/${station.id}`}
              type="button"
              className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
            >
              {station.name} ({station.location})
            </Link>
          </div>
        ))
      }

      <div className="py-4">
        <Link
          href={`/`}
          type="button"
          className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
        >
          Zurück
        </Link>
      </div>
    </div>
  )
}