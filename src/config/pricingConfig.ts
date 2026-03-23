/**
 * Configurable pricing rules for POS.
 * Customer type determines which price tier is used.
 */

export type CustomerType = "retail" | "wholesale";

export const PRICING_CONFIG = {
  /** Use retail_price when customer type is retail */
  retail: "retail" as CustomerType,
  /** Use wholesale_price when customer type is wholesale */
  wholesale: "wholesale" as CustomerType,
  /** Default customer type for new bills */
  defaultCustomerType: "retail" as CustomerType,
  /** Tax rate (e.g. 0.05 = 5%) */
  defaultTaxRate: 0.05,
} as const;

/**
 * Resolve price for a product based on customer type.
 */
export function getPriceForCustomer(
  retailPrice: number,
  wholesalePrice: number,
  customerType: CustomerType
): number {
  return customerType === "wholesale" ? wholesalePrice : retailPrice;
}
