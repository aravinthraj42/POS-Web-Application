"use client";

import type { CustomerType } from "@/config/pricingConfig";

export interface CustomerTypeSelectorProps {
  value: CustomerType;
  onChange: (value: CustomerType) => void;
}

export function CustomerTypeSelector({ value, onChange }: CustomerTypeSelectorProps) {
  return (
    <div className="flex gap-2">
      <label className="flex cursor-pointer items-center gap-2">
        <input
          type="radio"
          name="customerType"
          checked={value === "retail"}
          onChange={() => onChange("retail")}
          className="h-4 w-4 text-emerald-600"
        />
        <span>Retail</span>
      </label>
      <label className="flex cursor-pointer items-center gap-2">
        <input
          type="radio"
          name="customerType"
          checked={value === "wholesale"}
          onChange={() => onChange("wholesale")}
          className="h-4 w-4 text-emerald-600"
        />
        <span>Wholesale</span>
      </label>
    </div>
  );
}
