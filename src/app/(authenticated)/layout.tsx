'use server'

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { jwtDecode, JwtPayload } from 'jwt-decode';

export default async function AuthenticatedLayout({
                                                    children,
                                                  }: Readonly<{
  children: React.ReactNode;
}>) {

  const [ requestHeaders, cookieStore ] = await Promise.all([
    headers(),
    cookies(),
  ])

  const token = cookieStore.get('app-token')?.value

  let jwtData: JwtPayload | null = null

  try {
    jwtData = jwtDecode(token!)
  } catch (err) {
    console.error(err)
    redirect(`/login`)
  }

  if (!cookieStore.has('app-token') || !jwtData || Math.floor(new Date().getTime() / 1000) >= (jwtData.exp || 0)) {
    if (requestHeaders.get('x-next-search-parameters')) {
      redirect(`/login?redirect_uri=${encodeURIComponent(requestHeaders.get('x-next-path') + '?' + requestHeaders.get('x-next-search-parameters'))}`)
    }

    if (requestHeaders.get('x-next-path')) {
      redirect(`/login?redirect_uri=${encodeURIComponent(requestHeaders.get('x-next-path')!)}`)
    }

    redirect(`/login`)
  }

  return children
}
