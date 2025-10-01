# Documentazione API - Sito Grafico

## Panoramica
Questo progetto include un sistema completo di gestione API per i prodotti (meals) con fetch, gestione degli errori e stati di caricamento.

## Struttura del Progetto

### Servizi API
- **`src/services/api.ts`** - Servizio principale per le chiamate API
- **`src/config/apiConfig.ts`** - Configurazione degli endpoint e parametri API
- **`src/hooks/useMeals.ts`** - Hook personalizzato per gestire i prodotti
- **`src/hooks/useMealOperations.ts`** - Hook per operazioni CRUD sui prodotti

### Componenti
- **`src/Components/MealsList.tsx`** - Lista prodotti con integrazione API
- **`src/Components/MealItem.tsx`** - Singolo elemento prodotto
- **`src/Components/Cart.tsx`** - Carrello prodotti

## Utilizzo delle API

### 1. Configurazione
Modifica `src/config/apiConfig.ts` per configurare:
- URL base dell'API
- Endpoints specifici
- Timeout delle richieste
- Headers di default

```typescript
export const API_CONFIG = {
  BASE_URL: 'https://your-api-url.com',
  ENDPOINTS: {
    MEALS: '/meals',
  },
  TIMEOUT: 10000,
};
```

### 2. Utilizzo del Hook useMeals
```typescript
import useMeals from '../hooks/useMeals';

const MyComponent = () => {
  const { meals, loading, error, refetch } = useMeals();
  
  if (loading) return <div>Caricamento...</div>;
  if (error) return <div>Errore: {error}</div>;
  
  return (
    <div>
      {meals.map(meal => (
        <div key={meal.id}>{meal.name}</div>
      ))}
    </div>
  );
};
```

### 3. Operazioni CRUD
```typescript
import useMealOperations from '../hooks/useMealOperations';

const AdminComponent = () => {
  const { addMeal, updateMeal, deleteMeal, loading, error } = useMealOperations();
  
  const handleAdd = async () => {
    const success = await addMeal({
      name: 'Nuovo Prodotto',
      description: 'Descrizione',
      price: 15.99
    });
    
    if (success) {
      console.log('Prodotto aggiunto!');
    }
  };
  
  return (
    <button onClick={handleAdd} disabled={loading}>
      {loading ? 'Aggiungendo...' : 'Aggiungi Prodotto'}
    </button>
  );
};
```

## Funzionalità Implementate

### ✅ Fetch dei Prodotti
- Caricamento asincrono dei prodotti
- Gestione degli stati di loading
- Gestione degli errori con retry
- Timeout configurabile

### ✅ Gestione degli Errori
- Messaggi di errore user-friendly
- Pulsante di retry per riprovare le chiamate
- Gestione dei timeout di rete

### ✅ Stati di Caricamento
- Spinner animato durante il caricamento
- Messaggi informativi per l'utente
- Disabilitazione dei controlli durante le operazioni

### ✅ Architettura Modulare
- Separazione delle responsabilità
- Hook riutilizzabili
- Configurazione centralizzata
- TypeScript per type safety

## Personalizzazione

### Per utilizzare una vera API:
1. Modifica `API_CONFIG.BASE_URL` in `apiConfig.ts`
2. Aggiorna `API_CONFIG.ENDPOINTS.MEALS` con il tuo endpoint
3. Modifica `ApiService.getMeals()` per utilizzare la vera API invece dei dati dummy

### Per aggiungere nuovi endpoint:
1. Aggiungi l'endpoint in `API_CONFIG.ENDPOINTS`
2. Crea il metodo corrispondente in `ApiService`
3. Crea un hook personalizzato se necessario

## Esempi di Integrazione

### Con Firebase
```typescript
// In apiConfig.ts
BASE_URL: 'https://your-project.firebaseio.com',
ENDPOINTS: {
  MEALS: '/meals.json',
}
```

### Con Express.js
```typescript
// In apiConfig.ts
BASE_URL: 'http://localhost:3000/api',
ENDPOINTS: {
  MEALS: '/meals',
}
```

### Con Next.js API Routes
```typescript
// In apiConfig.ts
BASE_URL: '/api',
ENDPOINTS: {
  MEALS: '/meals',
}
```

## Note Tecniche

- Utilizza `AbortController` per gestire i timeout
- Implementa retry automatico per errori di rete
- Supporta headers personalizzati
- Gestisce errori HTTP e di rete
- TypeScript per type safety completa
