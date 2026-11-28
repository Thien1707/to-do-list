import React from 'react';
import {
  FolderKanbanIcon,
  BarChartIcon,
  BellIcon,
  ShieldCheckIcon,
  CheckCircleIcon,
} from '../../components/Icons';

export default function AuthShowcase() {
  return (
    <aside className="auth-showcase" aria-label="Giới thiệu TaskFlow">
      {/* Top Brand Pill & Slogan */}
      <div className="showcase-header">
        <div className="showcase-badge">
          <span>Hệ thống Quản lý Công việc</span>
        </div>
        <h2 className="showcase-headline">
          Quản lý công việc &amp; <br />
          <span className="showcase-headline-gradient">tiến độ dự án trực quan</span>
        </h2>
        <p className="showcase-subtext">
          TaskFlow hỗ trợ phân loại nhiệm vụ theo bảng Kanban, theo dõi hạn chót và quản lý tiến độ thực tế cho cá nhân và nhóm.
        </p>
      </div>

      {/* Interactive Mockup Preview Card */}
      <div className="showcase-preview-card">
        <div className="showcase-preview-top">
          <div className="showcase-preview-title">
            <span className="showcase-preview-dot" />
            <span className="showcase-preview-name">Dự án: Xây dựng ứng dụng TaskFlow</span>
          </div>
          <span className="showcase-tag-status">
            Đang thực hiện
          </span>
        </div>

        {/* Progress bar */}
        <div className="showcase-progress-wrap">
          <div className="showcase-progress-labels">
            <span>Tiến độ nhiệm vụ</span>
            <strong>3 / 4 hoàn thành (75%)</strong>
          </div>
          <div className="showcase-progress-bar">
            <div className="showcase-progress-fill" style={{ width: '75%' }} />
          </div>
        </div>

        {/* Mini Task checklist preview */}
        <div className="showcase-task-list">
          <div className="showcase-task-item done">
            <CheckCircleIcon size={15} className="showcase-task-icon done" />
            <span className="showcase-task-text">Thiết kế CSDL MySQL &amp; API Backend</span>
            <span className="showcase-task-badge done">Hoàn thành</span>
          </div>
          <div className="showcase-task-item done">
            <CheckCircleIcon size={15} className="showcase-task-icon done" />
            <span className="showcase-task-text">Bảng Kanban kéo thả trạng thái công việc</span>
            <span className="showcase-task-badge done">Hoàn thành</span>
          </div>
          <div className="showcase-task-item done">
            <CheckCircleIcon size={15} className="showcase-task-icon done" />
            <span className="showcase-task-text">Đăng nhập tài khoản &amp; Google OAuth</span>
            <span className="showcase-task-badge done">Hoàn thành</span>
          </div>
          <div className="showcase-task-item in-progress">
            <span className="showcase-task-spinner" />
            <span className="showcase-task-text">Kiểm thử hệ thống &amp; Báo cáo đồ án</span>
            <span className="showcase-task-badge progress">Đang làm</span>
          </div>
        </div>

        {/* Realistic Card Bottom Info */}
        <div className="showcase-preview-footer">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            📁 Danh mục: <strong>Đồ án tốt nghiệp</strong>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            📌 Trạng thái: <span style={{ color: '#10b981', fontWeight: 600 }}>Đang hoạt động</span>
          </div>
        </div>
      </div>

      {/* 4 Feature Highlights Grid */}
      <div className="showcase-features-grid">
        <div className="showcase-feature-item">
          <div className="showcase-feature-icon icon-kanban">
            <FolderKanbanIcon size={18} />
          </div>
          <div className="showcase-feature-body">
            <h4>Bảng Kanban trực quan</h4>
            <p>Phân loại công việc theo các cột Cần làm, Đang làm và Hoàn thành.</p>
          </div>
        </div>

        <div className="showcase-feature-item">
          <div className="showcase-feature-icon icon-chart">
            <BarChartIcon size={18} />
          </div>
          <div className="showcase-feature-body">
            <h4>Thống kê tiến độ</h4>
            <p>Đo lường số lượng công việc đã hoàn thành và tiến độ tổng thể.</p>
          </div>
        </div>

        <div className="showcase-feature-item">
          <div className="showcase-feature-icon icon-bell">
            <BellIcon size={18} />
          </div>
          <div className="showcase-feature-body">
            <h4>Theo dõi hạn chót</h4>
            <p>Quản lý ngày hết hạn (due date) và mức độ ưu tiên của từng nhiệm vụ.</p>
          </div>
        </div>

        <div className="showcase-feature-item">
          <div className="showcase-feature-icon icon-shield">
            <ShieldCheckIcon size={18} />
          </div>
          <div className="showcase-feature-body">
            <h4>Phân quyền hệ thống</h4>
            <p>Tách biệt rõ ràng quyền hạn giữa Quản trị viên (Admin) và Người dùng.</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
