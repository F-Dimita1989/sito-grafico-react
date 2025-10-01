import { useState, useEffect } from 'react';
import ApiService from '../services/api';
import type { FakeStoreProduct } from '../types/FakeStoreProduct';

interface UseFakeStoreProductReturn {
  product: FakeStoreProduct | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useFakeStoreProduct = (id: string): UseFakeStoreProductReturn => {
  const [product, setProduct] = useState<FakeStoreProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProduct = async () => {
    if (!id) {
      setError('ID prodotto non fornito');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await ApiService.getFakeStoreProduct(id);
      
      if (response.success) {
        setProduct(response.data);
      } else {
        setError(response.error || 'Errore nel caricamento del prodotto');
      }
    } catch (err) {
      setError('Errore di rete durante il caricamento');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  return {
    product,
    loading,
    error,
    refetch: fetchProduct
  };
};

export default useFakeStoreProduct;



