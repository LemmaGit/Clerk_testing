import { apiClient } from "./api";

const URLS = {
  fetchUssersUrl: "users",
};

export const fetchUsers = () => {
  return apiClient.get(URLS.fetchUssersUrl, {
    baseURL: "https://jsonplaceholder.typicode.com/",
  });
};
