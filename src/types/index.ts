// Product (Google Sheets: Products)
export interface Product {
  id: number;
  name: string;
  barcode: string;
  retail_price: number;
  wholesale_price: number;
  stock: number;
}

// Customer (Google Sheets: Customers)
export interface Customer {
  id: number;
  name: string;
  type: "retail" | "wholesale";
}

// Invoice (Google Sheets: Invoices)
export interface Invoice {
  id: number;
  customer_type: "retail" | "wholesale";
  subtotal: number;
  tax: number;
  total: number;
  payment_method: string;
  date: string;
}

// InvoiceItem (Google Sheets: InvoiceItems)
export interface InvoiceItem {
  invoice_id: number;
  product_id: number;
  qty: number;
  price: number;
  total: number;
}

// Cart item (in-memory, for billing UI)
export interface CartItem {
  productId: number;
  name: string;
  barcode: string;
  qty: number;
  price: number;
  total: number;
  retail_price: number;
  wholesale_price: number;
}

// Invoice creation payload
export interface CreateInvoicePayload {
  customer_type: "retail" | "wholesale";
  payment_method: string;
  items: Array<{
    product_id: number;
    qty: number;
    price: number;
    total: number;
  }>;
}

// Printer mode
export type PrinterMode = "thermal_printer" | "browser_print" | "pdf_download";
