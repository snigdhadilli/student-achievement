import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:9094",
});

// attach user if needed
API.interceptors.request.use((config) => {
  const user = localStorage.getItem("user");

  if (user) {
    config.headers["Content-Type"] = "application/json";
  }

  return config;
});

export default API;