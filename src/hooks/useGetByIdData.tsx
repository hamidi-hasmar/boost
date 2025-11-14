import { useState, useEffect } from "react";
import type { DataDetails } from "../types/types";

function useGetByIdData(url: string) {
  const [details, setDetails] = useState<DataDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDataDetails = async (url: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to fetch");
      }
      const data = await response.json();
      setDetails(data);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDataDetails(url);
  }, [url]);

  return { loading, details, error };
}

export default useGetByIdData;
