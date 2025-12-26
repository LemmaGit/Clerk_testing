const baseURL =
  import.meta.env.NODE_ENV === "development" ? "https://api.clerk.dev/v1" : "/";

const request = async (url: string, options: RequestInit = {}) => {
  const res = await fetch(baseURL + url, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(error || "Request failed");
  }

  return res.json();
};

export const apiClient = {
  get: (url: string, config = {}) => request(url, { method: "GET", ...config }),

  post: (url: string, data: unknown, config = {}) =>
    request(url, {
      method: "POST",
      body: JSON.stringify(data),
      ...config,
    }),

  put: (url: string, data: unknown, config = {}) =>
    request(url, {
      method: "PUT",
      body: JSON.stringify(data),
      ...config,
    }),

  delete: (url: string, config = {}) =>
    request(url, { method: "DELETE", ...config }),
};
