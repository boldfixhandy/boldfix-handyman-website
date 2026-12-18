import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  getWpConfig,
  getWpHeaders,
  isWordPressMode,
  resolveApiUrl,
} from '../utils/wpRuntime.ts';

const app =
  typeof window !== 'undefined'
    ? getApps().length
      ? getApp()
      : initializeApp(firebaseConfig)
    : null;
export const auth = app ? getAuth(app) : (null as unknown as ReturnType<typeof getAuth>);
export const googleAuthProvider = typeof window !== 'undefined' ? new GoogleAuthProvider() : null;

export const signInWithGoogle = () => {
  if (!auth || !googleAuthProvider) {
    return Promise.reject(new Error('Google sign-in is only available in the browser.'));
  }
  return signInWithPopup(auth, googleAuthProvider);
};
export const logOut = () => (auth ? signOut(auth) : Promise.resolve());

export async function authFetch(input: string, init: RequestInit = {}): Promise<Response> {
  const url = resolveApiUrl(input);
  const wpConfig = getWpConfig();
  const headers = new Headers(init.headers);

  for (const [k, v] of Object.entries(getWpHeaders(wpConfig))) {
    headers.set(k, v);
  }
  if (typeof init.body === 'string' && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (isWordPressMode(wpConfig) && wpConfig?.isWpAdmin) {
    return fetch(url, { ...init, headers, credentials: 'same-origin' });
  }

  await auth.authStateReady();
  const user = auth.currentUser;
  if (!user) {
    throw new Error('User must be signed in.');
  }
  const token = await user.getIdToken();
  headers.set('Authorization', `Bearer ${token}`);
  return fetch(url, { ...init, headers });
}
