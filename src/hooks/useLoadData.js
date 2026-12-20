import { useState, useEffect } from 'react';
import axios from 'axios';

export default function useLoadData(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function getData() {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(url.trim(), { timeout: 10000 });
      setData(response.data);
    } catch (err) {
      setError(err.message || " حدث خطأ أثناء تحميل البيانات!");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getData();
  }, [url]);

  return { data, loading, error };
}