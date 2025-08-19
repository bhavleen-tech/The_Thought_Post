import axios from "axios";


const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

export const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true
});


export const AuthAPI = {
  login: (email, password) => api.post("/auth/login", { email, password }),
  register: (name, email, password) => api.post("/auth/register", { name, email, password }),
  me: () => api.get("/auth/me")
};

export const PostsAPI = {
  list: (q = "", page = 1) => api.get("/posts", { params: { q, page } }),
  create: (data, token) =>
    api.post("/posts", data, {
      headers: { Authorization: `Bearer ${token}` }
    }),
  get: (id) => api.get(`/posts/${id}`),
  comment: (id, content, token) =>
    api.post(`/posts/${id}/comments`, { content }, {
      headers: { Authorization: `Bearer ${token}` }
    })
};
