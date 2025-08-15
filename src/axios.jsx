import axios from "axios";

// Set default credentials globally
axios.defaults.withCredentials = true;

const API = axios.create({
  baseURL: "http://localhost:8080/api",
  withCredentials: true, // Optional but good to keep for clarity
});

export default API;
