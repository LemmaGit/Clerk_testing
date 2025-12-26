import { useState, useEffect } from "react";
import { apiClient } from "../api/apiWithFetch";

export const useApi = (url: string, options?: { enabled?: boolean }) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await apiClient.get(url);
      setData(res);
    } catch (err: any) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (options?.enabled !== false) {
      fetchData();
    }
  }, [url]);

  return { data, loading, error, refetch: fetchData };
};
