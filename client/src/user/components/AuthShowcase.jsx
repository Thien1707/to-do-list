import React from 'react';
import {
  FolderKanbanIcon,
  BarChartIcon,
  BellIcon,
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
