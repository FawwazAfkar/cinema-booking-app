import { SERVER_URL } from "../api/client";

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

// Format tanggal
export function formatDate(value) {
  if (!value) return "-";
  return new Date(value).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
