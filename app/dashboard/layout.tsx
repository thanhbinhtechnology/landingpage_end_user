'use client';

import PageShell from '@/components/layout/page-shell';
import AuthGuard from '@/components/auth/auth-guard';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageShell>
      <AuthGuard>{children}</AuthGuard>
    </PageShell>
  );
}
