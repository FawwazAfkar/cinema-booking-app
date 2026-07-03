import { SERVER_URL } from "../api/client";

// Pajak tiket 10%
export const TAX_RATE = 0.1;

// Harga akhir setelah pajak
export function priceWithTax(price) {
  return Number(price) * (1 + TAX_RATE);
}

// Format angka rupiah
export function formatRupiah(value) {
  const number = Number(value) || 0;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(number);
}

// Placeholder film
export function movieImageUrl(image) {
  if (!image) return null;
  if (image.startsWith("http")) return image;
  return `${SERVER_URL}${image}`;
}

// Format tanggal + jam
export function formatDateTime(value) {
  if (!value) return "-";
  return new Date(value).toLocaleString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Format tanggal
export function formatDate(value) {
  if (!value) return "-";
  return new Date(value).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
