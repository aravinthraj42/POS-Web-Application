import { NextResponse } from "next/server";
import { getCustomers } from "@/lib/services/googleSheetsService";

export async function GET() {
  try {
    const customers = await getCustomers();
    return NextResponse.json(customers);
  } catch (error) {
    console.error("GET /api/customers", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch customers" },
      { status: 500 }
    );
  }
}
