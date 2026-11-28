import React from 'react';
import {
  FolderKanbanIcon,
  BarChartIcon,
  BellIcon,
  CheckCircleIcon,
  ClipboardListIcon,
} from '../../components/Icons';

export default function AuthShowcase() {
  return (
    <aside className="auth-showcase" aria-label="Giới thiệu Hệ thống Quản lý Công việc Cá nhân">
      {/* Top Brand Pill & Slogan */}
      <div className="showcase-header">
        <div className="showcase-badge">
          <span>🎯 Quản lý công việc cá nhân</span>
        </div>
        <h2 className="showcase-headline">
          Lên kế hoạch &amp; <br />
          <span className="showcase-headline-gradient">quản lý mục tiêu cá nhân</span>
        </h2>
        <p className="showcase-subtext">
          Sắp xếp việc cần làm hàng ngày, ghi chú mục tiêu và theo dõi tiến độ hoàn thành của bản thân với bảng Kanban trực quan, khoa học.
        </p>
      </div>

      {/* Interactive Mockup Preview Card */}
      <div className="showcase-preview-card">
        <div className="showcase-preview-top">
          <div className="showcase-preview-title">
            <span className="showcase-preview-dot" />
            <span className="showcase-preview-name">Mục tiêu cá nhân hôm nay</span>
          </div>
          <span className="showcase-tag-status">
            Đang thực hiện
          </span>
        </div>

        {/* Progress bar */}
        <div className="showcase-progress-wrap">
          <div className="showcase-progress-labels">
            <span>Tiến độ ngày</span>
            <strong>2 / 4 mục tiêu hoàn thành (50%)</strong>
          </div>
          <div className="showcase-progress-bar">
            <div className="showcase-progress-fill" style={{ width: '50%' }} />
          </div>
        </div>

        {/* Mini Task checklist preview */}
        <div className="showcase-task-list">
          <div className="showcase-task-item done">
            <CheckCircleIcon size={15} className="showcase-task-icon done" />
            <span className="showcase-task-text">Chạy bộ 3km &amp; rèn luyện thể lực buổi sáng</span>
            <span className="showcase-task-badge done">Hoàn thành</span>
          </div>
          <div className="showcase-task-item done">
            <CheckCircleIcon size={15} className="showcase-task-icon done" />
            <span className="showcase-task-text">Đọc 20 trang sách phát triển bản thân</span>
            <span className="showcase-task-badge done">Hoàn thành</span>
          </div>
          <div className="showcase-task-item in-progress">
            <span className="showcase-task-spinner" />
            <span className="showcase-task-text">Hoàn thiện bài tập &amp; báo cáo cá nhân</span>
            <span className="showcase-task-badge progress">Đang làm</span>
          </div>
          <div className="showcase-task-item">
            <span style={{ width: 15, height: 15, borderRadius: '50%', border: '2px solid var(--border-color)', display: 'inline-block', flexShrink: 0 }} />
            <span className="showcase-task-text">Lập kế hoạch công việc cho ngày mai</span>
            <span className="showcase-task-badge" style={{ background: 'rgba(100, 116, 139, 0.1)', color: 'var(--text-secondary)' }}>Cần làm</span>
          </div>
        </div>

        {/* Realistic Card Bottom Info */}
        <div className="showcase-preview-footer">
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            📅 Thời gian: <strong>Hôm nay</strong>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            🎯 Trạng thái: <span style={{ color: '#10b981', fontWeight: 600 }}>Duy trì tiến độ tốt</span>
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
            <p>Phân loại việc cá nhân theo 3 trạng thái Cần làm, Đang làm và Đã xong.</p>
          </div>
        </div>

        <div className="showcase-feature-item">
          <div className="showcase-feature-icon icon-bell">
            <BellIcon size={18} />
          </div>
          <div className="showcase-feature-body">
            <h4>Hạn chót &amp; Nhắc nhở</h4>
            <p>Ghi nhớ deadline học tập và công việc cá nhân, không lo bị quá hạn.</p>
          </div>
        </div>

        <div className="showcase-feature-item">
          <div className="showcase-feature-icon icon-chart">
            <BarChartIcon size={18} />
          </div>
          <div className="showcase-feature-body">
            <h4>Theo dõi tiến độ</h4>
            <p>Nắm bắt tỷ lệ hoàn thành mục tiêu mỗi ngày để duy trì thói quen tốt.</p>
          </div>
        </div>

        <div className="showcase-feature-item">
          <div className="showcase-feature-icon icon-shield">
            <ClipboardListIcon size={18} />
          </div>
          <div className="showcase-feature-body">
            <h4>Phân loại nhãn công việc</h4>
            <p>Nhóm các đầu việc theo chủ đề Học tập, Công việc, Sức khỏe hay Cá nhân.</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
