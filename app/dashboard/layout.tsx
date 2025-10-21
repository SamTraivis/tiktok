import { DashboardNav } from "@/components/dashboard-nav"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen">
      <DashboardNav />
      <main className="flex-1 md:pl-64">
        <div className="pt-16 md:pt-0">
          {children}
        </div>
      </main>
    </div>
  )
}
