export const DELIVERY_FEE = 9.99;

export const PRODUCT_SIZES = ["Piccolo", "Medio", "Premium"] as const;
export type ProductSize = (typeof PRODUCT_SIZES)[number];

export function isProductSize(value: string | null | undefined): value is ProductSize {
  return PRODUCT_SIZES.includes(value as ProductSize);
}

// Listino unico: Piccolo 60, Medio 80, Premium 100 (il prezzo base del prodotto non incide).
export function getSizePrices(_basePrice?: number): Record<ProductSize, number> {
  return { Piccolo: 60, Medio: 80, Premium: 100 };
}

export function formatEur(value: number): string {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}
