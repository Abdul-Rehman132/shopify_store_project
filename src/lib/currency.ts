export const USD_TO_PKR_RATE = 278.5;

export function usdToPkr(usdAmount: number): number {
  return usdAmount * USD_TO_PKR_RATE;
}

export function pkrToUsd(pkrAmount: number): number {
  return pkrAmount / USD_TO_PKR_RATE;
}

export function formatPKR(usdAmount: number): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(Math.round(usdToPkr(usdAmount)));
}
