import axios from "axios";

const axiosParams = {
  baseURL:
    import.meta.env.NODE_ENV === "development"
      ? "https://api.clerk.dev/v1"
      : "/",
};

const axiosInstance = axios.create(axiosParams);

const api = (axios) => {
  return {
    get: (url: string, config) => axios.get(url, config),
    post: (url: string, data, config) => axios.post(url, data, config),
    put: (url: string, data, config) => axios.put(url, data, config),
    delete: (url: string, config) => axios.delete(url, config),
  };
};
export const apiClient = api(axiosInstance);