import Image from 'next/image';
import CheckImage from '@/static_content/images/check.png';
import Link from 'next/link';

export default async function SuccessPage({ params }) {
  const { stationId } = await params

  return (
    <div className="grid gap-8 text-center pt-16">
      <div className="text-xl font-bold">
        Gratulation<br/>
        Du hast es geschafft!
      </div>
      <div className="flex justify-center">
        <Image
          src={CheckImage}
          alt="Geschafft"
          width={300}
          height={300}
          />
      </div>
      <div>
        <Link
          href={`/theorie/${stationId}`}
          type="button"
          className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
        >
          Zurück zum Start
        </Link>
      </div>
    </div>
  )
}
