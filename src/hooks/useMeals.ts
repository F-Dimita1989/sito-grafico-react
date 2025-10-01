import { useState, useEffect } from 'react';
import ApiService from '../services/api';
import type { Meal } from '../types/Meal';

interface UseMealsReturn {
  meals: Meal[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useMeals = (): UseMealsReturn => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMeals = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await ApiService.getMeals();
      
      if (response.success) {
        setMeals(response.data);
      } else {
        setError(response.error || 'Errore nel caricamento dei prodotti');
      }
    } catch (err) {
      setError('Errore di rete durante il caricamento');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  return {
    meals,
    loading,
    error,
    refetch: fetchMeals
  };
};

export default useMeals;
