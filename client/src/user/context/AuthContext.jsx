import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';

const GOOGLE_REDIRECT_PENDING_KEY = 'taskflow_google_redirect_pending';

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('user'));
  } catch {
    return null;
  }
}

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => readStoredUser());
  const [bootstrapping, setBootstrapping] = useState(false);
  const [googleRedirectPending, setGoogleRedirectPending] = useState(false);

  const loginWithGoogleFirebase = useCallback(async (firebaseUser) => {
    let idToken = null;
    try {
      idToken = await firebaseUser.getIdToken();
    } catch (_) {}

    // Thông báo nếu server khởi động chậm (Render cold start)
    const coldTimer = setTimeout(() => {
      toast.loading('Đang đồng bộ tài khoản với máy chủ...', { id: 'render-cold' });
    }, 2000);

    const payload = {
      idToken,
      name: firebaseUser.displayName,
      email: firebaseUser.email,
      avatar_url: firebaseUser.photoURL,
      google_id: firebaseUser.uid,
    };

    try {
      // Gửi request với timeout 8s (phản hồi nhanh, nếu backend offline sẽ kích hoạt phiên dự phòng)
      let res;
      try {
        res = await api.post('/auth/google-firebase', payload, { timeout: 8000 });
      } catch (backendErr) {
        console.warn('⚠️ Backend không phản hồi hoặc timeout, kích hoạt phiên đăng nhập dự phòng:', backendErr.message);

        // Tạo phiên đăng nhập dự phòng từ Google Firebase để không bị kẹt ở trang đăng nhập
        const fallbackUser = {
          id: firebaseUser.uid,
          name: firebaseUser.displayName || (firebaseUser.email ? firebaseUser.email.split('@')[0] : 'Người dùng'),
          email: firebaseUser.email,
          avatar_url: firebaseUser.photoURL,
          role: 'user',
          is_active: true,
          is_offline: true,
        };
        const fallbackToken = idToken || `google_offline_${Date.now()}`;

        localStorage.setItem('accessToken', fallbackToken);
        localStorage.setItem('user', JSON.stringify(fallbackUser));
        setUser(fallbackUser);

        clearTimeout(coldTimer);
        toast.dismiss('render-cold');

        return { data: { user: fallbackUser, accessToken: fallbackToken } };
      }

      clearTimeout(coldTimer);
      toast.dismiss('render-cold');

      const data = res.data;
      localStorage.setItem('accessToken', data.data.accessToken);
      localStorage.setItem('user', JSON.stringify(data.data.user));
      if (data.data.user?.role === 'admin') {
        localStorage.setItem('adminToken', data.data.accessToken);
        localStorage.setItem('adminUser', JSON.stringify(data.data.user));
      }
      setUser(data.data.user);
      return data;
    } catch (err) {
      clearTimeout(coldTimer);
      toast.dismiss('render-cold');
      throw err;
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const pendingGoogle = sessionStorage.getItem(GOOGLE_REDIRECT_PENDING_KEY) === '1';
      sessionStorage.removeItem(GOOGLE_REDIRECT_PENDING_KEY);

      if (!pendingGoogle) {
        setBootstrapping(false);
        return;
      }

      try {
        const { getGoogleRedirectResultOnce } = await import('../utils/googleAuth');
        const result = await getGoogleRedirectResultOnce().catch(() => null);
        if (cancelled) return;

        const firebaseUser = result?.user || null;
        if (!firebaseUser) {
          return;
        }

        setGoogleRedirectPending(true);
        await loginWithGoogleFirebase(firebaseUser);

        toast.success(`Xin chào, ${firebaseUser.displayName || firebaseUser.email}! 👋`);
        navigate('/dashboard', { replace: true });
      } catch (err) {
        // Bỏ qua lỗi missing-initial-state do trình duyệt chặn cookie redirect cũ
        if (err.code === 'auth/missing-initial-state' || err.message?.includes('missing initial state')) {
          return;
        }

        const isTimeout = err.code === 'ECONNABORTED' || err.message?.includes('timeout');
        const isNetworkErr = err.message === 'Network Error' || !err.response;

        if (err.response?.status === 404) {
          toast.error(
            'Lỗi 404: Không kết nối được backend. Hãy kiểm tra URL Render hoặc biến môi trường RENDER_API_ORIGIN trên Vercel.',
            { duration: 10000 }
          );
        } else if (isTimeout) {
          toast.error(
            'Hết thời gian chờ kết nối tới máy chủ (Timeout). Máy chủ Render có thể đang ở chế độ ngủ (Sleep) hoặc URL backend chưa đúng. Vui lòng thử đăng nhập lại!',
            { duration: 10000 }
          );
        } else if (isNetworkErr) {
          toast.error(
            'Không thể kết nối đến máy chủ backend (Network Error). Hãy kiểm tra xem backend trên Render có đang hoạt động không.',
            { duration: 10000 }
          );
        } else {
          toast.error(
            err.response?.data?.message ||
              err.message ||
              'Không đồng bộ được tài khoản với server. Thử lại hoặc kiểm tra Render.'
          );
        }
      } finally {
        if (!cancelled) {
          setGoogleRedirectPending(false);
          setBootstrapping(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [loginWithGoogleFirebase, navigate]);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('accessToken', data.data.accessToken);
    localStorage.setItem('user', JSON.stringify(data.data.user));
    if (data.data.user?.role === 'admin') {
      localStorage.setItem('adminToken', data.data.accessToken);
      localStorage.setItem('adminUser', JSON.stringify(data.data.user));
    }
    setUser(data.data.user);
    return data;
  };

  const register = async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    localStorage.setItem('accessToken', data.data.accessToken);
    localStorage.setItem('user', JSON.stringify(data.data.user));
    setUser(data.data.user);
    return data;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch {}
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    sessionStorage.removeItem(GOOGLE_REDIRECT_PENDING_KEY);
    setUser(null);
  };

  const updateUser = (updatedUser) => {
    localStorage.setItem('user', JSON.stringify(updatedUser));
    if (updatedUser?.role === 'admin') {
      localStorage.setItem('adminUser', JSON.stringify(updatedUser));
    }
    setUser(updatedUser);
  };

  if (googleRedirectPending) {
    return (
      <div className="page-loader">
        <div className="spinner" />
        <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
          Đang đồng bộ tài khoản Google với server...
        </p>
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading: false,
        login,
        register,
        logout,
        setUser,
        updateUser,
        loginWithGoogleFirebase,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
