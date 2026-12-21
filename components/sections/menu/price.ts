import { CafeMenuData } from "@/types/template.type";

/** $5 or $9.50: whole amounts drop the cents. */
export const formatPrice = (amount: number) =>
  `${CafeMenuData.currency}${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
