import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8080", // عدّل حسب الباك
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config: any) => {
  const token = localStorage.getItem("token");
  try {
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }
    return Promise.resolve(config);
  } catch (error) {
    return Promise.reject(error);
  }
});

export default apiClient;
