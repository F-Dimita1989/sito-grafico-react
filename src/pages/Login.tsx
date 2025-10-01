import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useUser } from '../hooks/useUser';

const Login: React.FC = () => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const { user, login } = useUser();
  const navigate = useNavigate();

  // Se l'utente è già loggato, reindirizza alla home
  if (user && user.loggedIn) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Inserisci il tuo nome');
      return;
    }

    login(name.trim());
    navigate('/');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #822c0b 0%, #b2511f 100%)',
      padding: '2rem'
    }}>
      <div style={{
        background: 'white',
        padding: '3rem',
        borderRadius: '20px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
        maxWidth: '400px',
        width: '100%',
        textAlign: 'center'
      }}>
        <h1 style={{
          color: '#822c0b',
          marginBottom: '2rem',
          fontSize: '2rem',
          fontWeight: 'bold'
        }}>
          Accedi
        </h1>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Il tuo nome"
              style={{
                width: '100%',
                padding: '1rem',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                fontSize: '1rem',
                outline: 'none',
                transition: 'border-color 0.3s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#822c0b';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e0e0e0';
              }}
              autoFocus
            />
            {error && (
              <p style={{
                color: '#ff4444',
                fontSize: '0.9rem',
                marginTop: '0.5rem',
                textAlign: 'left'
              }}>
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              background: '#822c0b',
              color: 'white',
              border: 'none',
              padding: '1rem',
              borderRadius: '10px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease',
              marginBottom: '1rem'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#b2511f';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#822c0b';
            }}
          >
            Accedi
          </button>
        </form>

        <p style={{
          color: '#666',
          fontSize: '0.9rem',
          margin: 0
        }}>
          Inserisci il tuo nome per accedere all'area riservata
        </p>
      </div>
    </div>
  );
};

export default Login;
