export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

/** 2350000 → "$2.35 Million", matching the editorial price labels. */
export function formatPriceShort(price: number) {
  const millions = price / 1_000_000;
  const trimmed = millions.toFixed(2).replace(/\.?0+$/, "");
  return `$${trimmed} Million`;
}

export function formatArea(area: number) {
  return `${area.toLocaleString("en-US")} sq ft`;
}
