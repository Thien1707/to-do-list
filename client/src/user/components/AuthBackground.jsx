import React from 'react';

export default function AuthBackground() {
  return (
    <div className="auth-bg-layer" aria-hidden="true">
      {/* Decorative ambient color glow spots */}
      <div className="auth-ambient-glow auth-ambient-glow-1" />
      <div className="auth-ambient-glow auth-ambient-glow-2" />
      <div className="auth-ambient-glow auth-ambient-glow-3" />

      {/* Realistic background preview of internal TaskFlow interface */}
      <div className="auth-bg-app-mockup">
        {/* Top Navbar & Stats */}
        <div className="bg-mockup-header">
          <div className="bg-mockup-brand">
            <div className="bg-mockup-logo-mark" />
            <div className="bg-mockup-brand-text">TaskFlow <span>Workspace</span></div>
          </div>
          <div className="bg-mockup-search">
            <span className="bg-mockup-icon">🔍</span>
            <span>Tìm kiếm công việc cá nhân, nhãn, ghi chú...</span>
          </div>
          <div className="bg-mockup-stats">
            <div className="bg-mockup-stat-pill">📋 4 Nhiệm vụ</div>
            <div className="bg-mockup-stat-pill in-prog">⚡ 1 Đang làm</div>
            <div className="bg-mockup-stat-pill done">✅ 2 Hoàn thành</div>
          </div>
        </div>

        {/* 3 Kanban Columns Blueprint */}
        <div className="bg-mockup-board">
          {/* Column 1: Cần làm */}
          <div className="bg-mockup-col">
            <div className="bg-mockup-col-head">
              <span className="bg-col-dot todo" />
              <span className="bg-col-name">Cần làm</span>
              <span className="bg-col-count">1</span>
            </div>
            <div className="bg-mockup-card">
              <div className="bg-card-tag personal">Cá nhân</div>
              <div className="bg-card-title">Chuẩn bị kế hoạch tuần mới</div>
              <div className="bg-card-meta">📅 Chủ nhật &bull; 🏷️ Ghi chú</div>
            </div>
          </div>

          {/* Column 2: Đang làm */}
          <div className="bg-mockup-col">
            <div className="bg-mockup-col-head">
              <span className="bg-col-dot prog" />
              <span className="bg-col-name">Đang làm</span>
              <span className="bg-col-count">1</span>
            </div>
            <div className="bg-mockup-card active">
              <div className="bg-card-tag work">Học tập &amp; Làm việc</div>
              <div className="bg-card-title">Hoàn thiện bài tập &amp; báo cáo cá nhân</div>
              <div className="bg-card-meta urgent">🔥 Hôm nay 17:00 &bull; Ưu tiên cao</div>
            </div>
          </div>

          {/* Column 3: Hoàn thành */}
          <div className="bg-mockup-col">
            <div className="bg-mockup-col-head">
              <span className="bg-col-dot done" />
              <span className="bg-col-name">Hoàn thành</span>
              <span className="bg-col-count">2</span>
            </div>
            <div className="bg-mockup-card done">
              <div className="bg-card-tag health">Sức khỏe</div>
              <div className="bg-card-title">Chạy bộ 3km &amp; rèn luyện thể lực</div>
              <div className="bg-card-meta">✓ Hoàn thành lúc 07:00</div>
            </div>
            <div className="bg-mockup-card done">
              <div className="bg-card-tag learn">Phát triển bản thân</div>
              <div className="bg-card-title">Đọc 20 trang sách phát triển kỹ năng</div>
              <div className="bg-card-meta">✓ Hoàn thành lúc 11:30</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
