import Link from "next/link";

export default function DashboardLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-50">
      <nav className="sticky top-0 z-30 border-b border-zinc-200 bg-white shadow-sm">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
          <Link href="/dashboard" className="text-lg font-semibold text-emerald-700">
            POS
          </Link>
          <div className="flex gap-6">
            <Link href="/dashboard" className="text-zinc-600 hover:text-zinc-900">
              Dashboard
            </Link>
            <Link href="/dashboard/billing" className="text-zinc-600 hover:text-zinc-900">
              Billing
            </Link>
            <Link href="/dashboard/products" className="text-zinc-600 hover:text-zinc-900">
              Products
            </Link>
            <Link href="/dashboard/customers" className="text-zinc-600 hover:text-zinc-900">
              Customers
            </Link>
            <Link href="/dashboard/reports" className="text-zinc-600 hover:text-zinc-900">
              Reports
            </Link>
            <Link href="/dashboard/settings" className="text-zinc-600 hover:text-zinc-900">
              Settings
            </Link>
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
    </div>
  );
}
