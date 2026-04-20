import { useState, useEffect } from 'react';
import { api } from '../services/api';

export function useCountryDetail(code) {
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCountry() {
      try {
        const response = await api.get(`/alpha/${code}`);
        setCountry(response.data[0]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    if (code) {
      fetchCountry();
    }
  }, [code]);

  return { country, loading };
}