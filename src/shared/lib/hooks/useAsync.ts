import {useEffect, useState} from "react";

export function useAsync<T>(fn: () => Promise<T>, deps: any[] = []) {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [data, setData] = useState<T>();
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    let isMounted = true;
    const start = async () => {
      setIsLoading(true);
      setData(undefined);
      setError(null);
      try {
        const result = await fn();
        if (isMounted)
          setData(result);
      } catch (err) {
        if (isMounted)
          setError(err)
      } finally {
        if (isMounted)
          setIsLoading(false)
      }
    }
    start()
    return () => {
      isMounted = false
    }
  }, deps);

  return { data, isLoading, error };
}