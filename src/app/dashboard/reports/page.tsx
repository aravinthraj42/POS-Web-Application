export default function ReportsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900">Reports</h1>
      <p className="mt-2 text-zinc-600">
        Sales and invoice reports. Data is stored in Google Sheets (Invoices, InvoiceItems). 
        You can build reports from the sheet or extend this page later with charts and filters.
      </p>
      <div className="mt-8 rounded-lg border border-zinc-200 bg-white p-8 text-center text-zinc-500">
        Reports view – connect to Invoices sheet or add analytics integration.
      </div>
    </div>
  );
}
