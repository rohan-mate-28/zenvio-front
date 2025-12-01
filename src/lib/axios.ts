import axios from "axios";

// Minimal axios instance (no backend)
const API = axios.create({
  baseURL: "/", // not used, but safe
});

// No tokens / no cookies / no auth
export default API;
