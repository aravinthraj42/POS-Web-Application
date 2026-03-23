import { NextRequest, NextResponse } from "next/server";
import { getProductByBarcode } from "@/lib/services/productService";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ barcode: string }> }
) {
  try {
    const { barcode } = await params;
    const decoded = decodeURIComponent(barcode);
    const product = await getProductByBarcode(decoded);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json(product);
  } catch (error) {
    console.error("GET /api/products/barcode/[barcode]", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch product" },
      { status: 500 }
    );
  }
}
