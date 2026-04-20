import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext'; 
import api from '../services/api';
import { Chat } from '../components/Chat';
import PetShop from '../assets/Pet-ShopDark.png';
import { onUnreadCount } from '../services/socket';
import { ProductModal } from '../components/ProductModal';
import { ProductCRUD } from '../components/ProductCRUD';
import type { Product } from '../types/product';

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showChatList, setShowChatList] = useState(false);
  const [selectedUser, setSelectedUser] = useState<{ _id: string; name: string } | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCRUD, setShowCRUD] = useState(false);
  
  const { user, users, logout } = useAuth();
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    fetchProducts();
    loadUnreadCounts();

    onUnreadCount((count) => {
      setUnreadCount(count);
    });
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products');
      setProducts(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const loadUnreadCounts = async () => {
    try {
      const response = await api.get('/chat/unread');
      setUnreadCount(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = () => {
    if (window.confirm('¿Estás seguro de que deseas cerrar sesión?')) {
      logout();
    }
  };

  const refreshProducts = () => {
    fetchProducts();
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  const otherUsers = users.filter((u: User) => u._id !== user?._id);

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
        <div className="container">
          <a className="navbar-brand" href="#">
            <img src={PetShop} alt="Pet Shop" style={{ height: '60px' }} />
          </a>
          <div className="d-flex align-items-center gap-2">
            <span className="me-3 text-muted">
              Hola, <strong>{user?.name}</strong>
            </span>
            <button
              onClick={() => setShowChatList(!showChatList)}
              className="btn btn-primary position-relative"
            >
              💬 Chat
              {unreadCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {unreadCount}
                </span>
              )}
            </button>
            <button 
              onClick={handleLogout}
              className="btn btn-danger btn-sm"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </nav>

      {/* Productos */}
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="h3 mb-0">Nuestros Productos</h2>
          <span className="badge bg-secondary">{products.length} productos</span>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-5">
            <div className="display-1 mb-3">🐾</div>
            <p className="text-muted">No hay productos disponibles</p>
          </div>
        ) : (
          <div className="row g-4">
            {products.map((product) => (
              <div 
                key={product._id} 
                className="col-sm-6 col-md-4 col-lg-3"
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedProduct(product)}
              >
                <div className="card h-100 shadow-sm hover-shadow">
                  <div className="card-body text-center">
                    <div className="mb-3">
  {product.imageUrl ? (
    <img
      src={product.imageUrl}
      alt={product.name}
      className="img-fluid rounded"
      style={{ height: '150px', objectFit: 'contain' }}
    />
  ) : (
    <div className="display-1">🐕</div>
  )}
</div>
                    <h5 className="card-title fw-bold">{product.name}</h5>
                    <p className="card-text text-muted">{product.brand}</p>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <span className="h5 text-success fw-bold mb-0">${product.price}</span>
                      <button 
                        className="btn btn-sm btn-outline-success"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProduct(product);
                        }}
                      >
                        Comprar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal de producto */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* Modal de lista de chats */}
      {showChatList && (
        <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">💬 Conversaciones</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowChatList(false)}
                ></button>
              </div>
              <div className="modal-body p-0">
                {otherUsers.length === 0 ? (
                  <p className="text-center text-muted py-4 mb-0">No hay otros usuarios</p>
                ) : (
                  <div className="list-group list-group-flush">
                    {otherUsers.map((u: User) => (
                      <button
                        key={u._id}
                        className="list-group-item list-group-item-action d-flex align-items-center gap-3"
                        onClick={() => {
                          setSelectedUser({ _id: u._id, name: u.name });
                          setShowChatList(false);
                        }}
                      >
                        <div className="bg-primary bg-opacity-10 rounded-circle p-2">
                          <span>🐾</span>
                        </div>
                        <div>
                          <p className="fw-bold mb-0">{u.name}</p>
                          <small className="text-muted">{u.email}</small>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chat */}
      {selectedUser && (
        <Chat
          userId={selectedUser._id}
          userName={selectedUser.name}
          onClose={() => setSelectedUser(null)}
        />
      )}

      {/* CRUD para admin */}
   {isAdmin && showCRUD && (
  <div className="position-fixed bottom-0 end-0 m-3" style={{ zIndex: 1000, width: '500px' }}>
    <ProductCRUD 
      products={products}
      onProductChange={refreshProducts}
    />
  </div>
)}

      {/* Botón flotante para admin */}
      {isAdmin && (
        <button
          className="btn btn-primary rounded-circle position-fixed"
          style={{ bottom: '20px', right: '20px', width: '50px', height: '50px', zIndex: 1000 }}
          onClick={() => setShowCRUD(!showCRUD)}
        >
          {showCRUD ? '✕' : '⚙️'}
        </button>
      )}
    </>
  );
};