import { DashboardLayout } from '@/components/dashboard/dashboard-layout';    
import { Navbar } from '@/components/shared/navbar';
import { Footer } from '@/components/shared/footer';

export default function DashLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <DashboardLayout>{children}</DashboardLayout>
      <Footer />
    </div>
  );
}