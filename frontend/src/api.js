import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // backend server
});


API.interceptors.request.use((req) => {
  const user = localStorage.getItem("user");
  if (user) {
    const token = JSON.parse(user).token;
    if (token) req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Posts API
const PostsAPI = {
  getAll: () => API.get("/posts"),
  getById: (id) => API.get(`/posts/${id}`),
  create: (newPost) => API.post("/posts", newPost),
  addComment: (id, comment) => API.post(`/posts/${id}/comments`, comment),
};

export default PostsAPI;
