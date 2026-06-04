'use client'

import { Scanner } from '@yudiel/react-qr-scanner';
import Cookies from 'js-cookie';
import { useParams, useRouter } from 'next/navigation';

export default function QrCodeScanPage() {
  const router = useRouter()
  const { redirect_uri } : { redirect_uri: string } = useParams()

  return (
    <div>
      <Scanner onScan={(data) => {
        if (data[0].rawValue) {
          Cookies.set('app-token', data[0].rawValue)
          if (redirect_uri) {
            router.push(decodeURIComponent(redirect_uri))
          } else {
            router.push('/')
          }
        }
      }} sound={false} />
    </div>
  )
}
