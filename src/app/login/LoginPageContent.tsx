'use client'

import BewerbDigitalLogo from '@/static_content/images/jrk_bewerb_digital.svg';
import Image from 'next/image';
import LoginForm from '@/app/login/LoginForm';
import { getSessionData } from '@/utils/auth.utils';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPageContent() {
  //const { redirect_uri } = await searchParams
  const { redirect_uri } : { redirect_uri: string } = useParams()
  const router = useRouter()
  const user = getSessionData()

  if (user) {
    router.replace(redirect_uri || '/')
  }

  return (
    <div>
      <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
        <title>Login | JRK Bewerb Digital</title>
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <Image
            alt="JRK Bewerb Digital"
            src={BewerbDigitalLogo}
            height={47}
            width={120}
            className="mx-auto h-10 w-auto"
          />
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
            Tablet zum Bewerb freischalten
          </h2>
        </div>
      </div>
      <Link
        href={`/qrcodeScan`}
        type="button"
        className="text-center block rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50"
      >
        QR Code Scanner
      </Link>
    </div>
  )
}
