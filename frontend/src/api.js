
import axios from "axios";

const api = axios.create({
  baseURL: "https://student-crud-mern-o0ar.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
