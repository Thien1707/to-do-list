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
    <aside className="auth-showcase" aria-label="Giới thiệu Hệ thống Quản lý Công việc">
      {/* Top Brand Pill & Slogan */}
      <div className="showcase-header">
        <div className="showcase-badge">
          <span>Hệ thống Quản lý Công việc</span>
        </div>
        <h2 className="showcase-headline">
          Quản lý công việc &amp; <br />
          <span className="showcase-headline-gradient">tiến độ dự án</span>
        </h2>
        <p className="showcase-subtext">
          Tổ chức công việc hàng ngày khoa học, phân loại nhiệm vụ theo bảng Kanban trực quan và kiểm soát hạn chót hiệu quả.
        </p>
      </div>

      {/* Interactive Mockup Preview Card */}
      <div className="showcase-preview-card">
        <div className="showcase-preview-top">
          <div className="showcase-preview-title">
            <span className="showcase-preview-dot" />
            <span className="showcase-preview-name">Kế hoạch công việc tuần</span>
          </div>
          <span className="showcase-tag-status">
            Đang thực hiện
          </span>
        </div>

        {/* Progress bar */}
        <div className="showcase-progress-wrap">
          <div className="showcase-progress-labels">
            <span>Tiến độ nhiệm vụ</span>
            <strong>3 / 4 công việc hoàn thành (75%)</strong>
          </div>
          <div className="showcase-progress-bar">
            <div className="showcase-progress-fill" style={{ width: '75%' }} />
          </div>
        </div>

        {/* Mini Task checklist preview */}
        <div className="showcase-task-list">
          <div className="showcase-task-item done">
            <CheckCircleIcon size={15} className="showcase-task-icon done" />
            <span className="showcase-task-text">Lập danh sách công việc và phân công nhiệm vụ</span>
            <span className="showcase-task-badge done">Hoàn thành</span>
          </div>
          <div className="showcase-task-item done">
            <CheckCircleIcon size={15} className="showcase-task-icon done" />
            <span className="showcase-task-text">Thu thập tài liệu và chuẩn bị nội dung triển khai</span>
            <span className="showcase-task-badge done">Hoàn thành</span>
          </div>
          <div className="showcase-task-item done">
            <CheckCircleIcon size={15} className="showcase-task-icon done" />
            <span className="showcase-task-text">Họp đánh giá tiến độ và xử lý các vướng mắc</span>
            <span className="showcase-task-badge done">Hoàn thành</span>
          </div>
          <div className="showcase-task-item in-progress">
            <span className="showcase-task-spinner" />
            <span className="showcase-task-text">Hoàn thiện hồ sơ và gửi duyệt kế hoạch</span>
            <span className="showcase-task-badge progress">Đang làm</span>
          </div>
        </div>

        {/* Realistic Card Bottom Info */}
        <div className="showcase-preview-footer">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            👥 Phụ trách: <strong>Nhóm dự án</strong>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            ⏰ Hạn chót: <strong>Thứ Sáu tuần này</strong>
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
            <h4>Bảng Kanban công việc</h4>
            <p>Phân loại nhiệm vụ rõ ràng theo các cột Cần làm, Đang làm và Hoàn thành.</p>
          </div>
        </div>

        <div className="showcase-feature-item">
          <div className="showcase-feature-icon icon-bell">
            <BellIcon size={18} />
          </div>
          <div className="showcase-feature-body">
            <h4>Hạn chót &amp; Mức ưu tiên</h4>
            <p>Thiết lập ngày hết hạn và đánh dấu mức độ ưu tiên để không bỏ sót việc quan trọng.</p>
          </div>
        </div>

        <div className="showcase-feature-item">
          <div className="showcase-feature-icon icon-chart">
            <BarChartIcon size={18} />
          </div>
          <div className="showcase-feature-body">
            <h4>Theo dõi tiến độ</h4>
            <p>Nắm bắt tỷ lệ hoàn thành công việc và khối lượng nhiệm vụ trực quan, chính xác.</p>
          </div>
        </div>

        <div className="showcase-feature-item">
          <div className="showcase-feature-icon icon-shield">
            <ShieldCheckIcon size={18} />
          </div>
          <div className="showcase-feature-body">
            <h4>Quản lý &amp; Phân quyền</h4>
            <p>Hỗ trợ làm việc cá nhân hoặc theo nhóm với phân quyền thành viên và quản trị viên.</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
