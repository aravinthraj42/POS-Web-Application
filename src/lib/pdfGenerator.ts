import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import type { PrintPayload } from "./services/printerService";

export function generateInvoicePDF(payload: PrintPayload): jsPDF {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();

  doc.setFontSize(18);
  doc.text(payload.storeName, 14, 20);
  doc.setFontSize(10);
  doc.text(`Invoice #${payload.invoiceId}`, 14, 28);
  doc.text(`Date: ${payload.date}`, 14, 34);

  const tableData = payload.items.map((row) => [
    row.product,
    String(row.qty),
    row.price.toFixed(2),
    row.total.toFixed(2),
  ]);

  autoTable(doc, {
    startY: 42,
    head: [["Product", "Qty", "Price", "Total"]],
    body: tableData,
    theme: "grid",
    headStyles: { fillColor: [66, 66, 66] },
  });

  const finalY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;
  doc.setFontSize(11);
  doc.text(`Subtotal: ${payload.subtotal.toFixed(2)}`, 14, finalY);
  doc.text(`Tax: ${payload.tax.toFixed(2)}`, 14, finalY + 7);
  doc.text(`Total: ${payload.total.toFixed(2)}`, 14, finalY + 14);

  return doc;
}

export function downloadInvoicePDF(payload: PrintPayload, filename?: string): void {
  const doc = generateInvoicePDF(payload);
  doc.save(filename ?? `invoice-${payload.invoiceId}.pdf`);
}

export function openInvoicePDFInNewWindow(payload: PrintPayload): void {
  const doc = generateInvoicePDF(payload);
  const blob = doc.output("blob");
  const url = URL.createObjectURL(blob);
  const w = window.open(url, "_blank");
  if (w) {
    w.onload = () => URL.revokeObjectURL(url);
  }
}
