import axios from "axios";

const api = axios.create({ baseURL: "/api" });

// Attach the JWT (saved at login) to every request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("clientflow_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Send the user back to login when the token expires.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("clientflow_token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: (email, password) => api.post("/auth/login", { email, password }),
  register: (name, email, password) => api.post("/auth/register", { name, email, password }),
  me: () => api.get("/auth/me")
};

export const clientsApi = {
  list: (params) => api.get("/clients", { params }),
  create: (data) => api.post("/clients", data),
  update: (id, data) => api.put(`/clients/${id}`, data),
  remove: (id) => api.delete(`/clients/${id}`)
};

export const dealsApi = {
  list: (params) => api.get("/deals", { params }),
  pipeline: () => api.get("/deals/pipeline"),
  create: (data) => api.post("/deals", data),
  moveStage: (id, stage) => api.patch(`/deals/${id}/stage`, { stage })
};

export const tasksApi = {
  list: (params) => api.get("/tasks", { params }),
  create: (data) => api.post("/tasks", data),
  toggle: (id) => api.patch(`/tasks/${id}/toggle`)
};

export const statsApi = {
  overview: () => api.get("/stats/overview"),
  revenue: (months) => api.get("/stats/revenue", { params: { months } })
};

export default api;
