import { useEffect, useState } from 'react';
export default function useApiData(load) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function run() {
      setLoading(true);
      setError('');
      try {
        const result = await load(controller.signal);
        if (!controller.signal.aborted) setData(result);
      } catch (err) {
        if (!controller.signal.aborted) setError(err.response?.data?.message || 'Unable to connect. Check your connection and try again.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    run();
    return () => controller.abort();
  }, [load, attempt]);
  return { data, loading, error, retry: () => setAttempt(value => value + 1) };
}
