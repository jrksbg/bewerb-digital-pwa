import Link from 'next/link';
import Image from 'next/image';
import LJL25Logo from '@/static_content/images/ljc2025_logo.png'

export default async function Home() {
  return (
    <div className="space-y-6">
      <div className="flex justify-center">
        <Image
          src={LJL25Logo}
          alt="Logo Landesjugendcamp 2025 Saalbach"
          width={500 * 0.8}
          height={600 * 0.8}
        />
      </div>
      <Link
        href={`/theorie`}
        type="button"
        className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
      >
        Theorie
      </Link>
      <Link
        href={`/praxis`}
        type="button"
        className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
      >
        Praxis
      </Link>
      <Link
        href={`/sozial`}
        type="button"
        className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
      >
        Sozial
      </Link>
      <Link
        href={`/zivilcourage`}
        type="button"
        className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
      >
        Zivilcourage
      </Link>
    </div>
  );
}
