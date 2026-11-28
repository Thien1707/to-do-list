import React from 'react';
import {
  FolderKanbanIcon,
  BarChartIcon,
  BellIcon,
  ShieldCheckIcon,
  SparklesIcon,
  CheckCircleIcon,
  ZapIcon,
  FlameIcon,
} from '../../components/Icons';

export default function AuthShowcase() {
  return (
    <aside className="auth-showcase" aria-label="Giới thiệu TaskFlow">
      {/* Top Brand Pill & Slogan */}
      <div className="showcase-header">
        <div className="showcase-badge">
          <SparklesIcon size={14} />
          <span>Nền tảng quản lý công việc thế hệ mới</span>
        </div>
        <h2 className="showcase-headline">
          Quản lý công việc thông minh, <br />
          <span className="showcase-headline-gradient">tối ưu hiệu suất mỗi ngày.</span>
        </h2>
        <p className="showcase-subtext">
          TaskFlow đồng hành cùng bạn và đội ngũ sắp xếp nhiệm vụ theo chuẩn Kanban trực quan,
          tự động nhắc việc qua Email và theo dõi tiến độ thời gian thực.
        </p>
      </div>

      {/* Interactive Mockup Preview Card */}
      <div className="showcase-preview-card">
        <div className="showcase-preview-top">
          <div className="showcase-preview-title">
            <span className="showcase-preview-dot" />
            <span className="showcase-preview-name">🚀 Dự án: Nâng cấp TaskFlow v2.0</span>
          </div>
          <span className="showcase-tag-urgent">
            <FlameIcon size={13} /> Khẩn cấp
          </span>
        </div>

        {/* Progress bar */}
        <div className="showcase-progress-wrap">
          <div className="showcase-progress-labels">
            <span>Tiến độ hoàn thành</span>
            <strong>85% (17/20 Task)</strong>
          </div>
          <div className="showcase-progress-bar">
            <div className="showcase-progress-fill" style={{ width: '85%' }} />
          </div>
        </div>

        {/* Mini Task checklist preview */}
        <div className="showcase-task-list">
          <div className="showcase-task-item done">
            <CheckCircleIcon size={15} className="showcase-task-icon done" />
            <span className="showcase-task-text">Nhắc việc qua Email trước 2 ngày</span>
            <span className="showcase-task-badge done">Hoàn thành</span>
          </div>
          <div className="showcase-task-item done">
            <CheckCircleIcon size={15} className="showcase-task-icon done" />
            <span className="showcase-task-text">Bảng Kanban kéo thả trạng thái linh hoạt</span>
            <span className="showcase-task-badge done">Hoàn thành</span>
          </div>
          <div className="showcase-task-item in-progress">
            <span className="showcase-task-spinner" />
            <span className="showcase-task-text">Thống kê Burndown & Đo lường Story Points</span>
            <span className="showcase-task-badge progress">Đang làm</span>
          </div>
        </div>

        {/* Mockup Card Bottom Metrics & Avatars */}
        <div className="showcase-preview-footer">
          <div className="showcase-avatar-stack">
            <span className="showcase-avatar avatar-1" title="Hòa Khánh">H</span>
            <span className="showcase-avatar avatar-2" title="Quản trị viên">A</span>
            <span className="showcase-avatar avatar-3" title="Thành viên">T</span>
            <span className="showcase-avatar-more">+5</span>
          </div>
          <div className="showcase-pill-metrics">
            <span className="showcase-metric-pill">
              <ZapIcon size={12} /> +45% Hiệu suất
            </span>
            <span className="showcase-metric-pill success">
              🎯 99.8% Đúng hạn
            </span>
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
            <p>Phân loại Cần làm, Đang làm, Hoàn thành với thao tác kéo thả mượt mà.</p>
          </div>
        </div>

        <div className="showcase-feature-item">
          <div className="showcase-feature-icon icon-chart">
            <BarChartIcon size={18} />
          </div>
          <div className="showcase-feature-body">
            <h4>Biểu đồ & Thống kê</h4>
            <p>Đo lường tiến độ và Story Points chuẩn xác theo thời gian thực.</p>
          </div>
        </div>

        <div className="showcase-feature-item">
          <div className="showcase-feature-icon icon-bell">
            <BellIcon size={18} />
          </div>
          <div className="showcase-feature-body">
            <h4>Cảnh báo hạn chót Email</h4>
            <p>Tự động gửi email nhắc việc trước hạn chót, loại bỏ hoàn toàn nỗi lo trễ hạn.</p>
          </div>
        </div>

        <div className="showcase-feature-item">
          <div className="showcase-feature-icon icon-shield">
            <ShieldCheckIcon size={18} />
          </div>
          <div className="showcase-feature-body">
            <h4>Đăng nhập 1 chạm & Phân quyền</h4>
            <p>Hỗ trợ Google One-Tap, phân quyền Admin & User an toàn bảo mật.</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
