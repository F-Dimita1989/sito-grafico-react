// Configurazione per le API
export const API_CONFIG = {
  // URL base dell'API - modifica questo per puntare alla tua API reale
  BASE_URL: 'https://jsonplaceholder.typicode.com',
  
  // Endpoints specifici
  ENDPOINTS: {
    MEALS: '/meals',
    USERS: '/users',
    POSTS: '/posts'
  },
  
  // Timeout per le richieste (in millisecondi)
  TIMEOUT: 10000,
  
  // Headers di default
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
};

// Funzione per costruire URL completi
export const buildApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

// Funzione per ottenere headers con eventuali token di autenticazione
export const getHeaders = (customHeaders?: Record<string, string>): Record<string, string> => {
  return {
    ...API_CONFIG.DEFAULT_HEADERS,
    ...customHeaders
  };
};

export default API_CONFIG;
