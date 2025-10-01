import { useState } from 'react';
import ApiService from '../services/api';
import type { Meal } from '../types/Meal';

interface UseMealOperationsReturn {
  addMeal: (meal: Omit<Meal, 'id'>) => Promise<boolean>;
  updateMeal: (id: string, meal: Partial<Meal>) => Promise<boolean>;
  deleteMeal: (id: string) => Promise<boolean>;
  loading: boolean;
  error: string | null;
}

export const useMealOperations = (): UseMealOperationsReturn => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addMeal = async (meal: Omit<Meal, 'id'>): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);
      const response = await ApiService.addMeal(meal);
      
      if (response.success) {
        return true;
      } else {
        setError(response.error || 'Errore nell\'aggiunta del prodotto');
        return false;
      }
    } catch (err) {
      setError('Errore di rete durante l\'aggiunta');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateMeal = async (id: string, meal: Partial<Meal>): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);
      const response = await ApiService.updateMeal(id, meal);
      
      if (response.success) {
        return true;
      } else {
        setError(response.error || 'Errore nell\'aggiornamento del prodotto');
        return false;
      }
    } catch (err) {
      setError('Errore di rete durante l\'aggiornamento');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteMeal = async (id: string): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);
      const response = await ApiService.deleteMeal(id);
      
      if (response.success) {
        return true;
      } else {
        setError(response.error || 'Errore nell\'eliminazione del prodotto');
        return false;
      }
    } catch (err) {
      setError('Errore di rete durante l\'eliminazione');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    addMeal,
    updateMeal,
    deleteMeal,
    loading,
    error
  };
};

export default useMealOperations;
