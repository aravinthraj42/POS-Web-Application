# POS – Billing / Point of Sale Web Application

A configurable **Billing / POS web application** built with **Next.js (App Router)**, supporting barcode scanning, billing, **Google Sheets** as the database, and optional external devices (barcode scanners, thermal printers).

**Repository:** [github.com/aravinthraj42/POS-Web-Application](https://github.com/aravinthraj42/POS-Web-Application)

## Architecture

```
Barcode Scanner (keyboard input)
        ↓
Next.js UI (Billing Screen)
        ↓
Next.js API Routes
        ↓
Service Layer
        ↓
Google Sheets API
```

## Tech Stack

- **Frontend:** Next.js (App Router), React, TailwindCSS, Zustand
- **Backend:** Next.js API Routes, Node.js
- **Database:** Google Sheets API
- **Devices:** Barcode scanner (keyboard HID), thermal printer (future), PDF export fallback

## Clone & run locally

```bash
git clone https://github.com/aravinthraj42/POS-Web-Application.git
cd POS-Web-Application
npm install
```

Copy environment template and add your Google Sheets credentials:

```bash
copy .env.example .env.local   # Windows
# cp .env.example .env.local   # macOS / Linux
```

Then:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) → **Open Billing (POS)** or **Dashboard**.

### Other scripts

| Command        | Description        |
|----------------|--------------------|
| `npm run dev`  | Development server |
| `npm run build`| Production build   |
| `npm run start`| Run production build |
| `npm run lint` | ESLint             |

## Security (important for Git)

- **Never commit** `.env`, `.env.local`, or service account JSON keys.
- Only **`.env.example`** (placeholders) is safe to push; real secrets stay local or in your host’s env (e.g. Vercel).
- If you ever push a key by mistake, **rotate** the Google service account key and revoke the old one.

## Getting started (full setup)

### 1. Install dependencies

```bash
npm install
```

### 2. Google Sheets setup

1. Create a Google Cloud project and enable the **Google Sheets API**.
2. Create a **service account** and download its JSON key.
3. Create a new Google Sheet with four sheets (tabs): **Products**, **Customers**, **Invoices**, **InvoiceItems**.
4. Use these column headers (row 1):

   **Products:** `id` | `name` | `barcode` | `retail_price` | `wholesale_price` | `stock`  
   **Customers:** `id` | `name` | `type` (retail / wholesale)  
   **Invoices:** `id` | `customer_type` | `subtotal` | `tax` | `total` | `payment_method` | `date`  
   **InvoiceItems:** `invoice_id` | `product_id` | `qty` | `price` | `total`

5. Share the spreadsheet with the service account email (Editor access).

### 3. Environment variables

Copy `.env.example` to `.env.local` and set:

```env
GOOGLE_SHEET_ID=your_spreadsheet_id
GOOGLE_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

(Use the values from your service account JSON; keep newlines as `\n` in `GOOGLE_PRIVATE_KEY`.)

## Pushing this project to GitHub (first time)

If the repo is empty and this folder is not a git repo yet:

```bash
cd POS-Web-Application
git init
git add .
git commit -m "Initial commit: POS web application"
git branch -M main
git remote add origin https://github.com/aravinthraj42/POS-Web-Application.git
git push -u origin main
```

If you already have commits elsewhere, add the remote and push as usual.

## Core modules

| Module     | Route                   | Description                          |
|-----------|--------------------------|--------------------------------------|
| Dashboard | `/dashboard`             | Overview and quick links             |
| Billing   | `/dashboard/billing`     | POS billing screen                   |
| Products  | `/dashboard/products`    | Product catalog (from Google Sheet)  |
| Customers | `/dashboard/customers`   | Customers (retail / wholesale)       |
| Reports   | `/dashboard/reports`     | Sales / invoice reports (placeholder)|
| Settings  | `/dashboard/settings`    | Store and device configuration       |

## Billing screen (POS)

- **Barcode scanner:** Focus the “Scan barcode” field; scanner types the code and sends Enter → product is looked up and added to cart (or quantity increased).
- **Manual search:** Search products by name or barcode and add to cart.
- **Customer type:** Retail or Wholesale (uses `retail_price` or `wholesale_price`).
- **Cart:** Adjust quantity, remove items; subtotal, tax, and grand total update automatically.
- **Actions:** Generate Invoice (saves to Google Sheets), Print (opens PDF in new tab), Download PDF.

## API routes

- `GET /api/products` – list all products
- `GET /api/products/barcode/[barcode]` – get product by barcode
- `POST /api/invoice` – create invoice and invoice items (body: `customer_type`, `payment_method`, `items[]`)
- `GET /api/customers` – list customers

## File upload fallback

If a barcode scanner is not available:

- **Upload product list CSV** with columns: `id`, `name`, `barcode`, `retail_price`, `wholesale_price`, `stock`. Parsed products can be added to the cart (e.g. for bulk or manual entry).
- **Upload barcode image** – hook is in place for future integration (e.g. client-side barcode decoding).

## Folder structure

```
src/
  app/
    dashboard/          # Dashboard, billing, products, customers, reports, settings
    api/                # products, products/barcode/[barcode], invoice, customers
  components/
    Billing/            # BarcodeInput, CartTable, CartSummary, CustomerTypeSelector, ProductSearch, FileUploadFallback
    Invoice/            # InvoiceActions
    UI/                 # Button
  config/
    pricingConfig.ts    # Retail / wholesale pricing, tax rate
  hooks/
    useBarcodeScanner.ts
  lib/
    services/           # googleSheetsService, productService, invoiceService, printerService, barcodeService
    pdfGenerator.ts
  store/
    cartStore.ts        # Zustand cart state
  types/
    index.ts
```

## Future extensions

The codebase is structured to support:

- Inventory tracking
- Supplier purchases
- Barcode generation
- Offline mode
- Thermal printer support
- Multi-store support

## License

This project is **private** / use as you see fit for your own deployment.
