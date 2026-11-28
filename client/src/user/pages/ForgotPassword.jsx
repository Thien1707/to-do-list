import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import { TaskFlowLogo, MailIcon, SparklesIcon } from '../../components/Icons';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [devResetUrl, setDevResetUrl] = useState('');
  const [emailSent, setEmailSent] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      toast.error('Vui lòng nhập email');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post('/auth/forgot-password', { email: trimmed });
      setSent(true);
      if (data.data?.devResetUrl) {
        setDevResetUrl(data.data.devResetUrl);
        setEmailSent(data.data.emailSent ?? false);
        console.info('Reset URL:', data.data.devResetUrl);
      }
      toast.success(data.message || 'Đã tạo liên kết đặt lại mật khẩu');
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        (err.response?.status === 404
          ? 'Không kết nối được API backend. Kiểm tra Render + biến RENDER_API_ORIGIN trên Vercel.'
          : 'Gửi yêu cầu thất bại');
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  // Trích xuất path nội bộ nếu link có cùng dạng /reset-password?token=...
  const getInternalResetPath = (url) => {
    if (!url) return '/reset-password';
    try {
      const parsed = new URL(url);
      return `${parsed.pathname}${parsed.search}`;
    } catch {
      const queryIdx = url.indexOf('?');
      return queryIdx !== -1 ? `/reset-password${url.substring(queryIdx)}` : '/reset-password';
    }
  };

  return (
    <main className="auth-page" id="main-content">
      <div className="auth-ambient-glow auth-ambient-glow-1" aria-hidden="true" />
      <div className="auth-ambient-glow auth-ambient-glow-2" aria-hidden="true" />
      <div className="auth-ambient-glow auth-ambient-glow-3" aria-hidden="true" />

      <div className="auth-box animate-fadein">
        <div className="auth-logo">
          <TaskFlowLogo size={46} />
          <span className="auth-brand-name">TaskFlow</span>
        </div>

        <div className="auth-badge-pill">
          <MailIcon size={14} />
          <span>Yêu cầu đặt lại mật khẩu</span>
        </div>

        <div className="auth-title">
          <h1>Quên mật khẩu</h1>
          <p>Nhập email đã đăng ký — chúng tôi gửi link đặt lại mật khẩu</p>
        </div>

        {sent ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {emailSent
                ? 'Kiểm tra hộp thư (và thư rác). Link có hiệu lực 1 giờ.'
                : 'Đã tạo liên kết đặt lại mật khẩu thành công cho tài khoản của bạn.'}
            </p>

            {devResetUrl && (
              <div
                style={{
                  padding: '1rem',
                  background: 'rgba(99, 102, 241, 0.08)',
                  border: '1px solid rgba(99, 102, 241, 0.25)',
                  borderRadius: '0.75rem',
                  textAlign: 'center',
                }}
              >
                <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginBottom: '0.75rem', fontWeight: 600, lineHeight: 1.5 }}>
                  {!emailSent
                    ? '⚡ Chưa nhận được email? Bạn có thể bấm trực tiếp bên dưới:'
                    : '⚡ Liên kết đặt lại mật khẩu trực tiếp:'}
                </p>
                <Link
                  to={getInternalResetPath(devResetUrl)}
                  className="btn btn-primary btn-full"
                  style={{ textDecoration: 'none', display: 'block', textAlign: 'center' }}
                >
                  👉 Bấm vào đây để đặt lại mật khẩu ngay
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setSent(false);
                setDevResetUrl('');
              }}
              className="btn btn-secondary btn-full"
              style={{ marginTop: '0.25rem' }}
            >
              🔄 Gửi lại hoặc đổi email khác
            </button>
          </div>
        ) : (
          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="forgot-email">Email *</label>
              <div className="auth-input-wrapper">
                <span className="auth-input-icon">
                  <MailIcon size={18} />
                </span>
                <input
                  id="forgot-email"
                  type="email"
                  className="form-input auth-input-with-icon"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Đang gửi...' : 'Gửi link đặt lại mật khẩu'}
            </button>
          </form>
        )}

        <div className="auth-footer" style={{ marginTop: '1.25rem' }}>
          <Link to="/login">← Quay lại đăng nhập</Link>
        </div>
      </div>
    </main>
  );
}
