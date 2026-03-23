import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4">
      <main className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-zinc-900">POS – Billing</h1>
        <p className="mt-2 text-zinc-600">
          Point of Sale with barcode scanning, Google Sheets, and PDF invoices.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <Link
            href="/dashboard/billing"
            className="rounded-lg bg-emerald-600 px-4 py-3 text-center font-medium text-white transition hover:bg-emerald-700"
          >
            Open Billing (POS)
          </Link>
          <Link
            href="/dashboard"
            className="rounded-lg border border-zinc-200 px-4 py-3 text-center font-medium text-zinc-700 transition hover:bg-zinc-50"
          >
            Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}
