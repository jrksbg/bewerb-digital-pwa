'use client'

import Cookies from 'js-cookie';
import { jwtDecode, JwtPayload } from 'jwt-decode';
import { redirect } from 'next/navigation';

export function getSessionData() {
  'use client'

  const jwt = Cookies.get('app-token')

  let jwtData: JwtPayload | null = null

  try {
    jwtData = jwtDecode(jwt!)
  } catch (err) {
    console.error(err)
  }

  if (!jwt || Math.floor(new Date().getTime() / 1000) >= (jwtData?.exp || 0)) {
    Cookies.remove('app-token')
    return null
  }

  return {
    token: jwt,
    data: jwtData,
  }
}
