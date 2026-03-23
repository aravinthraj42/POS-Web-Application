export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900">Settings</h1>
      <p className="mt-2 text-zinc-600">
        Store name, tax rate, and device options (thermal printer, barcode scanner) can be configured here.
      </p>
      <div className="mt-8 space-y-6">
        <section className="rounded-lg border border-zinc-200 bg-white p-6">
          <h2 className="font-semibold text-zinc-900">Google Sheets</h2>
          <p className="mt-1 text-sm text-zinc-500">
            Set GOOGLE_SHEET_ID, GOOGLE_CLIENT_EMAIL, and GOOGLE_PRIVATE_KEY in .env.local.
          </p>
        </section>
        <section className="rounded-lg border border-zinc-200 bg-white p-6">
          <h2 className="font-semibold text-zinc-900">Print / PDF</h2>
          <p className="mt-1 text-sm text-zinc-500">
            Default: PDF download. Thermal printer support can be added when a device is connected.
          </p>
        </section>
      </div>
    </div>
  );
}
