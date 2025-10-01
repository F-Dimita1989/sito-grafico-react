import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../hooks/useUser';
import { useCart } from '../contexts/CartContext';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useUser();
  const { cartItems } = useCart();
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'settings'>('profile');

  // Dati mock per demo (in un'app reale verrebbero dal backend)
  const userProfile = {
    email: `${user?.name.toLowerCase().replace(' ', '.')}@email.com`,
    phone: '+39 123 456 7890',
    address: 'Via Roma 123, 00100 Roma, Italia',
    joinDate: 'Gennaio 2024',
    avatar: `https://via.placeholder.com/150x150/822c0b/ffffff?text=${user?.name.charAt(0)}`
  };

  const orders = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      total: 89.97,
      status: 'Consegnato',
      items: ['Sushi x2', 'Schnitzel x1', 'Green Bowl x1']
    },
    {
      id: 'ORD-002',
      date: '2024-01-20',
      total: 156.50,
      status: 'In preparazione',
      items: ['Honey x3', 'Sweeties x2', 'WINSTER x1']
    },
    {
      id: 'ORD-003',
      date: '2024-01-25',
      total: 45.99,
      status: 'Spedito',
      items: ['Sushi x1', 'Green Bowl x2']
    }
  ];

  return (
    <div style={{
      maxWidth: '1000px',
      margin: '0 auto',
      padding: '2rem'
    }}>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: '3rem'
      }}>
        <h1 style={{
          color: '#333',
          fontSize: '3rem',
          margin: '0 0 1rem 0',
          fontWeight: 'bold'
        }}>
          Benvenuto, {user?.name}!
        </h1>
        <p style={{
          color: '#666',
          fontSize: '1.2rem',
          margin: 0
        }}>
          Gestisci le tue informazioni e i tuoi ordini
        </p>
        <div style={{
          background: '#e8f5e8',
          color: '#2d5a2d',
          padding: '0.8rem 1.5rem',
          borderRadius: '20px',
          display: 'inline-block',
          marginTop: '1rem',
          fontWeight: 'bold',
          fontSize: '1rem'
        }}>
          ✅ Account attivo e verificato
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        marginBottom: '2rem',
        background: '#f8f9fa',
        borderRadius: '10px',
        padding: '0.5rem'
      }}>
        <button
          onClick={() => setActiveTab('profile')}
          style={{
            background: activeTab === 'profile' ? '#822c0b' : 'transparent',
            color: activeTab === 'profile' ? 'white' : '#333',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1rem',
            margin: '0 0.5rem'
          }}
        >
          Profilo
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          style={{
            background: activeTab === 'orders' ? '#822c0b' : 'transparent',
            color: activeTab === 'orders' ? 'white' : '#333',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1rem',
            margin: '0 0.5rem'
          }}
        >
          Ordini
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          style={{
            background: activeTab === 'settings' ? '#822c0b' : 'transparent',
            color: activeTab === 'settings' ? 'white' : '#333',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1rem',
            margin: '0 0.5rem'
          }}
        >
          Impostazioni
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'profile' && (
        <div style={{
          background: 'white',
          borderRadius: '15px',
          padding: '2rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '2rem'
          }}>
            <img
              src={userProfile.avatar}
              alt="Avatar"
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                marginRight: '2rem',
                border: '4px solid #822c0b'
              }}
            />
            <div>
              <h2 style={{
                color: '#333',
                margin: '0 0 0.5rem 0',
                fontSize: '2rem'
              }}>
                {user?.name}
              </h2>
              <p style={{
                color: '#666',
                margin: 0,
                fontSize: '1.1rem'
              }}>
                Membro dal {userProfile.joinDate}
              </p>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            <div>
              <h3 style={{ color: '#333', marginBottom: '1rem' }}>Informazioni Personali</h3>
              <div style={{ marginBottom: '1rem' }}>
                <strong style={{ color: '#666' }}>Email:</strong>
                <span style={{ marginLeft: '0.5rem', color: '#333' }}>{userProfile.email}</span>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong style={{ color: '#666' }}>Telefono:</strong>
                <span style={{ marginLeft: '0.5rem', color: '#333' }}>{userProfile.phone}</span>
              </div>
              <div>
                <strong style={{ color: '#666' }}>Indirizzo:</strong>
                <span style={{ marginLeft: '0.5rem', color: '#333' }}>{userProfile.address}</span>
              </div>
            </div>

            <div>
              <h3 style={{ color: '#333', marginBottom: '1rem' }}>Statistiche</h3>
              <div style={{ marginBottom: '1rem' }}>
                <strong style={{ color: '#666' }}>Ordini totali:</strong>
                <span style={{ marginLeft: '0.5rem', color: '#333' }}>{orders.length}</span>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong style={{ color: '#666' }}>Spesa totale:</strong>
                <span style={{ marginLeft: '0.5rem', color: '#bb531f', fontWeight: 'bold' }}>
                  €{orders.reduce((sum, order) => sum + order.total, 0).toFixed(2)}
                </span>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong style={{ color: '#666' }}>Prodotti nel carrello:</strong>
                <span style={{ marginLeft: '0.5rem', color: '#333' }}>{cartItems.length}</span>
              </div>
              <div>
                <strong style={{ color: '#666' }}>Membro da:</strong>
                <span style={{ marginLeft: '0.5rem', color: '#333' }}>1 mese</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div style={{
          background: 'white',
          borderRadius: '15px',
          padding: '2rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{
            color: '#333',
            margin: '0 0 2rem 0',
            fontSize: '2rem'
          }}>
            I Miei Ordini
          </h2>

          {orders.map(order => (
            <div
              key={order.id}
              style={{
                border: '1px solid #e9ecef',
                borderRadius: '10px',
                padding: '1.5rem',
                marginBottom: '1rem',
                background: '#f8f9fa'
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem'
              }}>
                <div>
                  <h3 style={{
                    color: '#333',
                    margin: '0 0 0.5rem 0',
                    fontSize: '1.2rem'
                  }}>
                    Ordine #{order.id}
                  </h3>
                  <p style={{
                    color: '#666',
                    margin: 0,
                    fontSize: '0.9rem'
                  }}>
                    Data: {order.date}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    color: '#bb531f',
                    fontSize: '1.3rem',
                    fontWeight: 'bold',
                    marginBottom: '0.5rem'
                  }}>
                    €{order.total.toFixed(2)}
                  </div>
                  <span style={{
                    background: order.status === 'Consegnato' ? '#d4edda' : 
                               order.status === 'In preparazione' ? '#fff3cd' : '#cce5ff',
                    color: order.status === 'Consegnato' ? '#155724' : 
                           order.status === 'In preparazione' ? '#856404' : '#004085',
                    padding: '0.3rem 0.8rem',
                    borderRadius: '15px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold'
                  }}>
                    {order.status}
                  </span>
                </div>
              </div>
              <div>
                <strong style={{ color: '#666' }}>Prodotti:</strong>
                <ul style={{
                  margin: '0.5rem 0 0 1rem',
                  color: '#333',
                  fontSize: '0.9rem'
                }}>
                  {order.items.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'settings' && (
        <div style={{
          background: 'white',
          borderRadius: '15px',
          padding: '2rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{
            color: '#333',
            margin: '0 0 2rem 0',
            fontSize: '2rem'
          }}>
            Impostazioni
          </h2>

          <div style={{
            display: 'grid',
            gap: '2rem'
          }}>
            <div>
              <h3 style={{ color: '#333', marginBottom: '1rem' }}>Notifiche</h3>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem',
                background: '#f8f9fa',
                borderRadius: '8px',
                marginBottom: '1rem'
              }}>
                <span style={{ color: '#333' }}>Email per nuovi ordini</span>
                <input type="checkbox" defaultChecked style={{ transform: 'scale(1.2)' }} />
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem',
                background: '#f8f9fa',
                borderRadius: '8px',
                marginBottom: '1rem'
              }}>
                <span style={{ color: '#333' }}>SMS per aggiornamenti</span>
                <input type="checkbox" style={{ transform: 'scale(1.2)' }} />
              </div>
            </div>

            <div>
              <h3 style={{ color: '#333', marginBottom: '1rem' }}>Privacy</h3>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem',
                background: '#f8f9fa',
                borderRadius: '8px',
                marginBottom: '1rem'
              }}>
                <span style={{ color: '#333' }}>Profilo pubblico</span>
                <input type="checkbox" style={{ transform: 'scale(1.2)' }} />
              </div>
            </div>

            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              marginTop: '2rem',
              flexWrap: 'wrap'
            }}>
              <button
                onClick={() => navigate('/merch')}
                style={{
                  background: '#822c0b',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  transition: 'background-color 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = '#6b1f08';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = '#822c0b';
                }}
              >
                Salva Modifiche
              </button>
              <button
                onClick={logout}
                style={{
                  background: '#dc3545',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  transition: 'background-color 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = '#c82333';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = '#dc3545';
                }}
              >
                Logout
              </button>
              <button
                style={{
                  background: '#6c757d',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  transition: 'background-color 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = '#5a6268';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = '#6c757d';
                }}
              >
                Cancella Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
