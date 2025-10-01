import React, { useState, useMemo } from 'react';
import { useProducts } from '../contexts/ProductsContext';
import type { FakeStoreProduct } from '../types/FakeStoreProduct';

const Merch: React.FC = () => {
  const { products, loading, error, refetch } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // Estrai tutte le categorie uniche
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(products.map(product => product.category))];
    return uniqueCategories.sort();
  }, [products]);

  // Filtra i prodotti
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === '' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.target.value);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 2rem',
        textAlign: 'center'
      }}>
        <div style={{
          width: '50px',
          height: '50px',
          border: '4px solid #f3f3f3',
          borderTop: '4px solid #822c0b',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          marginBottom: '1rem'
        }} />
        <p style={{
          fontSize: '1.1rem',
          color: '#666',
          margin: 0
        }}>
          Caricamento prodotti...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 2rem',
        textAlign: 'center',
        background: '#ffe6e6',
        borderRadius: '10px',
        margin: '2rem auto',
        maxWidth: '600px'
      }}>
        <h3 style={{
          color: '#d32f2f',
          margin: '0 0 1rem 0',
          fontSize: '1.2rem'
        }}>
          Errore nel caricamento
        </h3>
        <p style={{
          color: '#666',
          margin: '0 0 1.5rem 0',
          fontSize: '1rem'
        }}>
          {error}
        </p>
        <button
          onClick={refetch}
          style={{
            background: '#822c0b',
            color: 'white',
            border: 'none',
            padding: '0.8rem 2rem',
            borderRadius: '25px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1rem'
          }}
        >
          Riprova
        </button>
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '2rem 1rem'
    }}>
      <h1 style={{
        textAlign: 'center',
        marginBottom: '2rem',
        color: '#333',
        fontSize: '2.5rem',
        fontWeight: 'bold'
      }}>
        Merch Store
      </h1>

      {/* Filtri */}
      <div style={{
        background: 'white',
        padding: '2rem',
        borderRadius: '10px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        marginBottom: '2rem',
        display: 'flex',
        gap: '1rem',
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        <div style={{ flex: '1', minWidth: '200px' }}>
          <label style={{
            display: 'block',
            marginBottom: '0.5rem',
            fontWeight: 'bold',
            color: '#333'
          }}>
            Cerca per titolo:
          </label>
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Inserisci il titolo del prodotto..."
            style={{
              width: '100%',
              padding: '0.8rem',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              fontSize: '1rem',
              outline: 'none',
              transition: 'border-color 0.3s ease'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#822c0b';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e0e0e0';
            }}
          />
        </div>

        <div style={{ flex: '1', minWidth: '200px' }}>
          <label style={{
            display: 'block',
            marginBottom: '0.5rem',
            fontWeight: 'bold',
            color: '#333'
          }}>
            Filtra per categoria:
          </label>
          <select
            value={selectedCategory}
            onChange={handleCategoryChange}
            style={{
              width: '100%',
              padding: '0.8rem',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              fontSize: '1rem',
              outline: 'none',
              background: 'white',
              cursor: 'pointer'
            }}
          >
            <option value="">Tutte le categorie</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div style={{ alignSelf: 'flex-end' }}>
          <button
            onClick={clearFilters}
            style={{
              background: 'transparent',
              color: '#822c0b',
              border: '2px solid #822c0b',
              padding: '0.8rem 1.5rem',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '1rem',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#822c0b';
              e.currentTarget.style.color = 'white';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#822c0b';
            }}
          >
            Pulisci filtri
          </button>
        </div>
      </div>

      {/* Risultati */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1rem'
      }}>
        <h2 style={{
          margin: 0,
          color: '#333',
          fontSize: '1.5rem'
        }}>
          Prodotti trovati: {filteredProducts.length}
        </h2>
        
        {(searchTerm || selectedCategory) && (
          <div style={{
            fontSize: '0.9rem',
            color: '#666'
          }}>
            Filtri attivi: {searchTerm && `"${searchTerm}"`} {searchTerm && selectedCategory && '•'} {selectedCategory && selectedCategory}
          </div>
        )}
      </div>

      {/* Griglia prodotti */}
      {filteredProducts.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '4rem 2rem',
          background: 'white',
          borderRadius: '10px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{
            color: '#666',
            margin: '0 0 1rem 0'
          }}>
            Nessun prodotto trovato
          </h3>
          <p style={{
            color: '#999',
            margin: 0
          }}>
            Prova a modificare i filtri di ricerca
          </p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}>
          {filteredProducts.map((product: FakeStoreProduct) => (
            <div
              key={product.id}
              style={{
                background: 'white',
                borderRadius: '10px',
                padding: '1rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                cursor: 'pointer',
                border: '1px solid #e0e0e0'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
              }}
            >
              <div style={{
                width: '100%',
                height: '200px',
                background: '#f5f5f5',
                borderRadius: '8px',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}>
                <img 
                  src={product.image} 
                  alt={product.title}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain'
                  }}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling!.style.display = 'flex';
                  }}
                />
                <div style={{
                  display: 'none',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#999',
                  fontSize: '0.9rem'
                }}>
                  Immagine non disponibile
                </div>
              </div>
              
              <h3 style={{
                margin: '0 0 0.5rem 0',
                fontSize: '1rem',
                fontWeight: 'bold',
                color: '#333',
                lineHeight: '1.3',
                height: '2.6rem',
                overflow: 'hidden',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical'
              }}>
                {product.title}
              </h3>
              
              <p style={{
                margin: '0 0 0.5rem 0',
                fontSize: '0.8rem',
                color: '#666',
                height: '2.4rem',
                overflow: 'hidden',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical'
              }}>
                {product.description}
              </p>
              
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.5rem'
              }}>
                <span style={{
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  color: '#822c0b'
                }}>
                  ${product.price.toFixed(2)}
                </span>
                <span style={{
                  fontSize: '0.8rem',
                  color: '#666',
                  background: '#f0f0f0',
                  padding: '0.2rem 0.5rem',
                  borderRadius: '12px'
                }}>
                  {product.category}
                </span>
              </div>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.8rem',
                color: '#666'
              }}>
                <span>⭐ {product.rating.rate}</span>
                <span>({product.rating.count})</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Merch;