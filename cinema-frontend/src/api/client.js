import axios from "axios";

// URL server backend Express. Ubah bila backend berjalan di host/port lain.
export const SERVER_URL = "http://localhost:3000";

// Instance axios dengan baseURL ke /api, dipakai semua request.
const client = axios.create({
  baseURL: `${SERVER_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

export default client;
