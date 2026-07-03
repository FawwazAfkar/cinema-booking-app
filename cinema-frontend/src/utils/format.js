import { SERVER_URL } from "../api/client";

// Format angka menjadi mata uang Rupiah, mis. 45000 -> "Rp45.000".
export function formatRupiah(value) {
  const number = Number(value) || 0;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(number);
}

// Bangun URL gambar movie. Kolom `image` dari API berupa path "/uploads/..".
// Kembalikan null bila kosong agar bisa ditampilkan placeholder.
export function movieImageUrl(image) {
  if (!image) return null;
  if (image.startsWith("http")) return image;
  return `${SERVER_URL}${image}`;
}

// Format tanggal ISO menjadi format lokal Indonesia, mis. "7 November 2014".
export function formatDate(value) {
  if (!value) return "-";
  return new Date(value).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
