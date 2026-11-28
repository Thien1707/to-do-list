import { signInWithPopup, signInWithRedirect, getRedirectResult, onAuthStateChanged } from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase';

export const GOOGLE_REDIRECT_PENDING_KEY = 'taskflow_google_redirect_pending';

/** Chỉ gọi getRedirectResult một lần mỗi page load (tránh Strict Mode / double mount). */
let redirectResultPromise = null;

export function getGoogleRedirectResultOnce() {
  if (!redirectResultPromise) {
    redirectResultPromise = getRedirectResult(auth);
  }
  return redirectResultPromise;
}

function isLocalDevHost() {
  if (typeof window === 'undefined') return false;
  const h = window.location.hostname;
  return h === 'localhost' || h === '127.0.0.1';
}

export function useGooglePopup() {
  return import.meta.env.VITE_GOOGLE_SIGNIN_REDIRECT !== 'true';
}

export async function startGoogleSignIn() {
  // Luôn dùng signInWithPopup mặc định trên cả Vercel và Local:
  // 1. Phản hồi tức thì trong 1 giây, người dùng không phải chờ đợi
  // 2. Không reload lại trang, không bị mất trạng thái
  // 3. Tránh hoàn toàn lỗi 'Unable to process request due to missing initial state'
  // 4. Tránh lỗi 'ERR_BLOCKED_BY_CLIENT' do tiện ích chặn quảng cáo trên trình duyệt
  if (useGooglePopup()) {
    try {
      return await signInWithPopup(auth, googleProvider);
    } catch (err) {
      if (err.code === 'auth/popup-blocked') {
        console.warn('Popup bị chặn, chuyển sang redirect...');
        sessionStorage.setItem(GOOGLE_REDIRECT_PENDING_KEY, '1');
        await signInWithRedirect(auth, googleProvider);
        return null;
      }
      throw err;
    }
  }

  sessionStorage.setItem(GOOGLE_REDIRECT_PENDING_KEY, '1');
  await signInWithRedirect(auth, googleProvider);
  return null;
}

/** Sau redirect, đôi khi getRedirectResult null nhưng auth.currentUser đã có. */
export function waitForFirebaseUser(timeoutMs = 10000) {
  if (auth.currentUser) {
    return Promise.resolve(auth.currentUser);
  }

  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      unsub();
      resolve(auth.currentUser || null);
    }, timeoutMs);

    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        clearTimeout(timer);
        unsub();
        resolve(user);
      }
    });
  });
}
