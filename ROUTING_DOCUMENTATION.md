# Documentazione Routing - Sito Grafico

## Panoramica
L'applicazione ora include un sistema di routing completo con React Router DOM per navigare tra diverse pagine.

## Rotte Implementate

### 🏠 **Home** (`/`)
- **File**: `src/pages/Home.tsx`
- **Descrizione**: Pagina principale con lista prodotti e carrello
- **Funzionalità**:
  - Visualizzazione prodotti con API fetch
  - Carrello funzionante
  - Aggiunta prodotti al carrello
  - Pulsanti "Dettagli" per ogni prodotto

### 📦 **Dettagli Prodotto** (`/product/:id`)
- **File**: `src/pages/ProductDetail.tsx`
- **Descrizione**: Pagina dettagliata per un singolo prodotto
- **Funzionalità**:
  - **Mostra l'ID del prodotto** dall'URL (come richiesto)
  - Informazioni complete del prodotto
  - Gestione errori (prodotto non trovato)
  - Navigazione di ritorno
  - Design responsive e moderno

### 📋 **Lista Prodotti** (`/products`)
- **File**: `src/pages/ProductsList.tsx`
- **Descrizione**: Vista griglia di tutti i prodotti
- **Funzionalità**:
  - Layout a griglia responsive
  - Hover effects sui prodotti
  - Navigazione ai dettagli
  - Design moderno con card

## Navigazione

### Header Migliorato
- **Logo cliccabile** per tornare alla home
- **Menu di navigazione** con indicatori di pagina attiva
- **Pulsante carrello** sempre visibile
- **Design responsive** e moderno

### Pulsanti di Navigazione
- **"Dettagli"** su ogni prodotto nella home
- **"Vedi Dettagli →"** nella lista prodotti
- **Pulsanti di ritorno** in tutte le pagine
- **Navigazione breadcrumb** implicita

## Esempi di Utilizzo

### Accesso ai Dettagli Prodotto
```
URL: /product/m1
Mostra: Dettagli del prodotto Sushi con ID "m1"
```

### Navigazione Programmatica
```typescript
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();
navigate('/product/m1'); // Vai ai dettagli del prodotto m1
navigate('/products');    // Vai alla lista prodotti
navigate('/');           // Torna alla home
```

### Lettura Parametri URL
```typescript
import { useParams } from 'react-router-dom';

const { id } = useParams<{ id: string }>();
console.log('ID prodotto:', id); // Mostra l'ID dal URL
```

## Struttura File

```
src/
├── pages/
│   ├── Home.tsx           # Pagina principale
│   ├── ProductDetail.tsx  # Dettagli prodotto
│   └── ProductsList.tsx   # Lista prodotti
├── Components/
│   ├── Header.tsx         # Header con navigazione
│   ├── MealItem.tsx       # Item prodotto con link
│   └── ...
├── App.tsx                # Configurazione routing
└── ...
```

## Funzionalità Chiave

### ✅ **Rotta `/product/:id` Implementata**
- Mostra l'ID del prodotto dall'URL
- Gestione errori per ID non validi
- Design professionale e responsive

### ✅ **Navigazione Completa**
- Header con menu di navigazione
- Pulsanti di ritorno in tutte le pagine
- Indicatori di pagina attiva

### ✅ **Design Moderno**
- Card responsive per i prodotti
- Hover effects e transizioni
- Colori coordinati con il tema

### ✅ **Gestione Errori**
- Prodotto non trovato
- Errori di caricamento API
- Pulsanti di retry

## Test delle Rotte

### Test Manuale
1. **Home**: `http://localhost:5174/`
2. **Lista Prodotti**: `http://localhost:5174/products`
3. **Dettagli Prodotto**: `http://localhost:5174/product/m1`

### Test di Navigazione
1. Clicca su "Dettagli" su un prodotto
2. Verifica che l'ID sia mostrato correttamente
3. Testa i pulsanti di navigazione
4. Verifica la gestione degli errori

## Personalizzazione

### Aggiungere Nuove Rotte
```typescript
// In App.tsx
<Route path="/nuova-rotta" element={<NuovoComponente />} />
```

### Modificare i Parametri URL
```typescript
// Per /product/:id/:category
const { id, category } = useParams<{ id: string; category: string }>();
```

### Aggiungere Query Parameters
```typescript
import { useSearchParams } from 'react-router-dom';
const [searchParams] = useSearchParams();
const filter = searchParams.get('filter');
```

## Note Tecniche

- **React Router DOM v6** per il routing
- **TypeScript** per type safety
- **Responsive design** per tutti i dispositivi
- **Gestione errori** completa
- **Performance ottimizzata** con lazy loading (futuro)

Il sistema di routing è ora completamente funzionante e pronto per l'uso! 🚀
