import axios from "axios";

// URL server backend Express. 
export const SERVER_URL = "http://localhost:3000";

// Instance axios
const client = axios.create({
  baseURL: `${SERVER_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

export default client;
