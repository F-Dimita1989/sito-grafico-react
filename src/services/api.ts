import type { Meal } from "../types/Meal";
import type { FakeStoreProduct } from "../types/FakeStoreProduct";
import { API_CONFIG, buildApiUrl, getHeaders } from "../config/apiConfig";

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
}

export class ApiService {
  private static async makeRequest<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);
      
      const response = await fetch(buildApiUrl(endpoint), {
        ...options,
        headers: getHeaders(options?.headers as Record<string, string>),
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return {
        data,
        success: true
      };
    } catch (error) {
      return {
        data: null as T,
        success: false,
        error: error instanceof Error ? error.message : 'Errore sconosciuto'
      };
    }
  }

  // Simula una chiamata API per i prodotti
  // In un'applicazione reale, sostituisci con la tua API endpoint
  static async getMeals(): Promise<ApiResponse<Meal[]>> {
    // Per ora restituiamo i dati dummy, ma in una vera app useresti:
    // return this.makeRequest<Meal[]>('/meals');
    
    // Simuliamo una chiamata API con un delay
    return new Promise((resolve) => {
      setTimeout(() => {
        const dummyMeals: Meal[] = [
          { id: "m1", name: "Sushi", description: "Finest fish and veggies", price: 22.99 },
          { id: "m2", name: "Schnitzel", description: "A german specialty", price: 16.5 },
          { id: "m3", name: "Green Bowl", description: "Healthy...and green...", price: 18.99 },
          { id: "m4", name: "Honey", description: "The sweetest taste ever", price: 20 },
          { id: "m5", name: "Sweeties", description: "The sweetest taste ever", price: 26.0 },
          { id: "m6", name: "WINSTER", description: "ryjn", price: 222.0 }
        ];
        
        resolve({
          data: dummyMeals,
          success: true
        });
      }, 1000);
    });
  }

  // Metodo per aggiungere un nuovo prodotto (per future implementazioni)
  static async addMeal(meal: Omit<Meal, 'id'>): Promise<ApiResponse<Meal>> {
    return this.makeRequest<Meal>(API_CONFIG.ENDPOINTS.MEALS, {
      method: 'POST',
      body: JSON.stringify(meal)
    });
  }

  // Metodo per aggiornare un prodotto esistente
  static async updateMeal(id: string, meal: Partial<Meal>): Promise<ApiResponse<Meal>> {
    return this.makeRequest<Meal>(`${API_CONFIG.ENDPOINTS.MEALS}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(meal)
    });
  }

  // Metodo per eliminare un prodotto
  static async deleteMeal(id: string): Promise<ApiResponse<void>> {
    return this.makeRequest<void>(`${API_CONFIG.ENDPOINTS.MEALS}/${id}`, {
      method: 'DELETE'
    });
  }

  // ===== FAKESTORE API METHODS =====
  
  // Helper per gestire le risposte JSON
  private static async handleJsonResponse<T>(response: Response): Promise<T> {
    // Controlla se la risposta è JSON valido
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      throw new Error('Risposta non è JSON valido');
    }
    
    const text = await response.text();
    if (!text.trim()) {
      throw new Error('Risposta vuota dal server');
    }
    
    try {
      return JSON.parse(text);
    } catch (jsonError) {
      throw new Error(`Errore parsing JSON: ${jsonError instanceof Error ? jsonError.message : 'Formato non valido'}`);
    }
  }
  
  // Metodo per ottenere un singolo prodotto da FakeStore
  static async getFakeStoreProduct(id: string): Promise<ApiResponse<FakeStoreProduct>> {
    try {
      // Aggiungi timeout per evitare richieste bloccate
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 secondi timeout
      
      const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await this.handleJsonResponse<FakeStoreProduct>(response);
      
      return {
        data,
        success: true
      };
    } catch (error) {
      console.error('Errore API FakeStore:', error);
      return {
        data: null as unknown as FakeStoreProduct,
        success: false,
        error: error instanceof Error ? error.message : 'Errore sconosciuto'
      };
    }
  }

  // Metodo per ottenere tutti i prodotti da FakeStore
  static async getAllFakeStoreProducts(): Promise<ApiResponse<FakeStoreProduct[]>> {
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await this.handleJsonResponse<FakeStoreProduct[]>(response);
      
      return {
        data,
        success: true
      };
    } catch (error) {
      console.error('Errore API FakeStore:', error);
      return {
        data: null as unknown as FakeStoreProduct[],
        success: false,
        error: error instanceof Error ? error.message : 'Errore sconosciuto'
      };
    }
  }

  // Metodo per ottenere prodotti per categoria da FakeStore
  static async getFakeStoreProductsByCategory(category: string): Promise<ApiResponse<FakeStoreProduct[]>> {
    try {
      const response = await fetch(`https://fakestoreapi.com/products/category/${category}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await this.handleJsonResponse<FakeStoreProduct[]>(response);
      
      return {
        data,
        success: true
      };
    } catch (error) {
      console.error('Errore API FakeStore:', error);
      return {
        data: null as unknown as FakeStoreProduct[],
        success: false,
        error: error instanceof Error ? error.message : 'Errore sconosciuto'
      };
    }
  }
}

export default ApiService;
