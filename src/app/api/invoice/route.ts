import { NextRequest, NextResponse } from "next/server";
import { createInvoice } from "@/lib/services/invoiceService";
import type { CreateInvoicePayload } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as CreateInvoicePayload;
    const { customer_type, payment_method, items } = body;
    if (!customer_type || !items?.length) {
      return NextResponse.json(
        { error: "customer_type and items are required" },
        { status: 400 }
      );
    }
    const result = await createInvoice({
      customer_type,
      payment_method: payment_method ?? "cash",
      items,
    });
    return NextResponse.json(result);
  } catch (error) {
    console.error("POST /api/invoice", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create invoice" },
      { status: 500 }
    );
  }
}
