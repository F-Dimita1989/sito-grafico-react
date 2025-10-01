# Struttura Router - Documentazione

## Panoramica
Refactoring della struttura del routing per migliorare l'organizzazione del codice, separando la definizione delle rotte in un file dedicato.

## Struttura Implementata

### 📁 **File Creati/Modificati**

#### `src/AppRouter.tsx` (NUOVO)
```typescript
import React from "react";
import { Routes, Route } from "react-router-dom";
import HomeWrapper from "./pages/HomeWrapper";
import ProductDetail from "./pages/ProductDetail";
import ProductsList from "./pages/ProductsList";
import Merch from "./pages/Merch";
import Profile from "./pages/Profile";

const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeWrapper />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/products" element={<ProductsList />} />
      <Route path="/merch" element={<Merch />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
};

export default AppRouter;
```

#### `src/App.tsx` (SEMPLIFICATO)
```typescript
import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Navbar from "./Components/Navbar";
import HeaderImage from "./Components/HeaderImage";
import AppRouter from "./AppRouter";

const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <HeaderImage />
      <AppRouter />
    </Router>
  );
};

export default App;
```

## Vantaggi della Nuova Struttura

### ✅ **Separazione delle Responsabilità**
- **App.tsx**: Gestisce solo il layout principale e il Router
- **AppRouter.tsx**: Gestisce solo la definizione delle rotte
- **Codice più pulito** e organizzato

### ✅ **Manutenibilità Migliorata**
- **Modifiche alle rotte** solo in AppRouter.tsx
- **Modifiche al layout** solo in App.tsx
- **Più facile** aggiungere nuove rotte

### ✅ **Leggibilità del Codice**
- **App.tsx** più semplice e focalizzato
- **AppRouter.tsx** dedicato alle rotte
- **Struttura più chiara** e comprensibile

## Rotte Configurate

### 📍 **Rotte Principali**
- **`/`** - Home (HomeWrapper)
- **`/product/:id`** - Dettagli prodotto (ProductDetail)
- **`/products`** - Lista prodotti (ProductsList)
- **`/merch`** - Merchandise store (Merch)
- **`/profile`** - Profilo utente (Profile)

### 🔄 **Struttura Layout**
```
App.tsx
├── Router (BrowserRouter)
    ├── Navbar
    ├── HeaderImage
    └── AppRouter
        └── Routes
            ├── Route "/" → HomeWrapper
            ├── Route "/product/:id" → ProductDetail
            ├── Route "/products" → ProductsList
            ├── Route "/merch" → Merch
            └── Route "/profile" → Profile
```

## Esempi di Utilizzo

### Aggiungere una Nuova Rotta
```typescript
// In AppRouter.tsx
import NewPage from "./pages/NewPage";

// Aggiungere nella sezione Routes
<Route path="/new-page" element={<NewPage />} />
```

### Modificare il Layout
```typescript
// In App.tsx
const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <HeaderImage />
      <NewComponent /> {/* Nuovo componente */}
      <AppRouter />
    </Router>
  );
};
```

## Test della Struttura

### 1. **Test Compilazione**
```bash
npm run build
# ✅ Dovrebbe compilare senza errori
```

### 2. **Test Routing**
1. Vai a `http://localhost:5174/`
2. Testa tutte le rotte:
   - Home, Merch, Profile
   - Dettagli prodotto
   - Lista prodotti

### 3. **Test Funzionalità**
- Navbar con evidenziazione attiva
- Carrello funzionante
- Navigazione tra pagine

## Personalizzazione

### Modificare le Rotte
```typescript
// In AppRouter.tsx
<Routes>
  <Route path="/" element={<HomeWrapper />} />
  <Route path="/about" element={<About />} />
  <Route path="/contact" element={<Contact />} />
  {/* Aggiungere nuove rotte qui */}
</Routes>
```

### Aggiungere Layout Condizionale
```typescript
// In App.tsx
const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <HeaderImage />
      <AppRouter />
      <Footer /> {/* Nuovo componente */}
    </Router>
  );
};
```

## Note Tecniche

- **React Router v6** per il routing
- **TypeScript** per type safety
- **Separazione logica** delle responsabilità
- **Import/Export** puliti e organizzati
- **Performance** ottimizzata

## Risultato Finale

✅ **App.tsx** semplificato e focalizzato  
✅ **AppRouter.tsx** dedicato alle rotte  
✅ **Struttura** più organizzata e manutenibile  
✅ **Routing** funzionante correttamente  
✅ **Codice** più pulito e leggibile  

La struttura del router è ora più organizzata e manutenibile! 🚀
