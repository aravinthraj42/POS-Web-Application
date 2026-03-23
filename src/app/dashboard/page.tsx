import Link from "next/link";

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900">Dashboard</h1>
      <p className="mt-2 text-zinc-600">
        Welcome to your POS. Start billing from the Billing screen.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          href="/dashboard/billing"
          className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-emerald-300 hover:shadow"
        >
          <h2 className="font-semibold text-emerald-700">Billing (POS)</h2>
          <p className="mt-1 text-sm text-zinc-500">Scan barcode, add items, generate invoice</p>
        </Link>
        <Link
          href="/dashboard/products"
          className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-emerald-300 hover:shadow"
        >
          <h2 className="font-semibold text-zinc-900">Products</h2>
          <p className="mt-1 text-sm text-zinc-500">Manage product catalog</p>
        </Link>
        <Link
          href="/dashboard/customers"
          className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-emerald-300 hover:shadow"
        >
          <h2 className="font-semibold text-zinc-900">Customers</h2>
          <p className="mt-1 text-sm text-zinc-500">Retail & wholesale customers</p>
        </Link>
        <Link
          href="/dashboard/reports"
          className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-emerald-300 hover:shadow"
        >
          <h2 className="font-semibold text-zinc-900">Reports</h2>
          <p className="mt-1 text-sm text-zinc-500">Sales and invoice reports</p>
        </Link>
        <Link
          href="/dashboard/settings"
          className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-emerald-300 hover:shadow"
        >
          <h2 className="font-semibold text-zinc-900">Settings</h2>
          <p className="mt-1 text-sm text-zinc-500">Store and device configuration</p>
        </Link>
      </div>
    </div>
  );
}
