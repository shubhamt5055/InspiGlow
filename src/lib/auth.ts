import type { AstroCookies } from 'astro';

const COOKIE_NAME = 'inspiglow_admin_session';
const SESSION_VALUE = 'inspiglow_auth_ok_session_token_v1';

export function checkAdminAuth(cookies: AstroCookies): boolean {
  try {
    const val = cookies.get(COOKIE_NAME)?.value;
    return val === SESSION_VALUE;
  } catch {
    return false;
  }
}

export function setAdminAuth(cookies: AstroCookies): void {
  cookies.set(COOKIE_NAME, SESSION_VALUE, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: false, // works on localhost as well as https
    maxAge: 60 * 60 * 24 * 7 // 7 days
  });
}

export function clearAdminAuth(cookies: AstroCookies): void {
  cookies.delete(COOKIE_NAME, {
    path: '/'
  });
}
