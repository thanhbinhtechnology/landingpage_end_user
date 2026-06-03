'use client';

import SoftButton from '@/components/ui/SoftButton';
import { useAuth } from '@/hooks/useAuth';

export default function DashboardPage() {
  const { user, signOut } = useAuth();

  return (
    <main className="pt-32 pb-20 px-6 max-w-2xl mx-auto">
      <div className="rounded-[2rem] bg-white/90 border border-white/70 shadow-soft-xl p-8 md:p-10">
        <span className="badge-soft text-brand-primary mb-4">Tài khoản</span>
        <h1 className="font-sans text-2xl md:text-3xl font-bold text-obsidian mb-2">
          Xin chào{user?.fullName ? `, ${user.fullName}` : ''}!
        </h1>
        <p className="font-sans text-on-surface-variant mb-6">
          {user?.email}
          {user?.role ? (
            <span className="ml-2 text-xs uppercase tracking-wide text-brand-primary/80">
              ({user.role})
            </span>
          ) : null}
        </p>
        <p className="font-sans text-sm text-on-surface-variant/80 mb-8 leading-relaxed">
          Bạn đã đăng nhập thành công. OAuth redirect về <code className="text-brand-primary">/dashboard</code>{' '}
          sẽ được xử lý tự động. Tiếp theo có thể liên kết sang Studio để chỉnh sửa thiệp.
        </p>
        <div className="flex flex-wrap gap-3">
          <SoftButton variant="primary" href="/mau-thiep">
            Xem mẫu thiệp
          </SoftButton>
          <SoftButton variant="secondary" onClick={signOut}>
            Đăng xuất
          </SoftButton>
        </div>
      </div>
    </main>
  );
}
