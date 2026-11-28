import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import {
  TaskFlowLogo,
  LockIcon,
  EyeIcon,
  EyeOffIcon,
  SparklesIcon,
} from '../../components/Icons';

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const navigate = useNavigate();
  const [form, setForm] = useState({ newPassword: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      toast.error('Link không hợp lệ. Yêu cầu gửi lại email quên mật khẩu.');
      return;
    }
    if (form.newPassword.length < 6) {
      toast.error('Mật khẩu tối thiểu 6 ký tự');
      return;
    }
    if (form.newPassword !== form.confirmPassword) {
      toast.error('Mật khẩu xác nhận không khớp');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post('/auth/reset-password', {
        token,
        new_password: form.newPassword,
        confirm_password: form.confirmPassword,
      });
      toast.success(data.message || 'Đặt lại mật khẩu thành công');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Không thể đặt lại mật khẩu');
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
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
          <div className="auth-title">
            <h1>Link không hợp lệ</h1>
            <p>Token thiếu hoặc đã hết hạn.</p>
          </div>
          <div className="auth-footer">
            <Link to="/forgot-password">← Gửi lại email quên mật khẩu</Link>
          </div>
        </div>
      </main>
    );
  }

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
          <SparklesIcon size={14} />
          <span>Bảo mật tài khoản</span>
        </div>

        <div className="auth-title">
          <h1>Mật khẩu mới</h1>
          <p>Nhập mật khẩu mới cho tài khoản của bạn</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="reset-new">Mật khẩu mới *</label>
            <div className="auth-input-wrapper">
              <span className="auth-input-icon">
                <LockIcon size={18} />
              </span>
              <input
                id="reset-new"
                type={showPassword ? 'text' : 'password'}
                className="form-input auth-input-with-icon"
                placeholder="Nhập mật khẩu mới (tối thiểu 6 ký tự)..."
                value={form.newPassword}
                onChange={(e) => setForm((p) => ({ ...p, newPassword: e.target.value }))}
                autoComplete="new-password"
                style={{ paddingRight: '2.75rem' }}
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
              >
                {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reset-confirm">Xác nhận mật khẩu *</label>
            <div className="auth-input-wrapper">
              <span className="auth-input-icon">
                <LockIcon size={18} />
              </span>
              <input
                id="reset-confirm"
                type={showConfirmPassword ? 'text' : 'password'}
                className="form-input auth-input-with-icon"
                placeholder="Nhập lại mật khẩu mới..."
                value={form.confirmPassword}
                onChange={(e) => setForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                autoComplete="new-password"
                style={{ paddingRight: '2.75rem' }}
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                title={showConfirmPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                aria-label={showConfirmPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
              >
                {showConfirmPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Đang lưu...' : 'Cập nhật mật khẩu'}
          </button>
        </form>

        <div className="auth-footer" style={{ marginTop: '1.25rem' }}>
          <Link to="/login">← Quay lại đăng nhập</Link>
        </div>
      </div>
    </main>
  );
}
