import React from 'react';
import type { Product } from '../types/product';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}>
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content" style={{ background: '#16213e', color: '#e0e0e0' }}>
          <div className="modal-header border-secondary">
            <h5 className="modal-title">{product.name}</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="row">
              <div className="col-md-5 text-center">
               <div className="bg-dark rounded p-3" style={{ background: '#0f3460' }}>
  {product.imageUrl ? (
    <img
      src={product.imageUrl}
      alt={product.name}
      className="img-fluid rounded"
      style={{ maxHeight: '250px', objectFit: 'contain' }}
    />
  ) : (
    <div className="display-1">🐕</div>
  )}
</div>
              </div>
              <div className="col-md-7">
                <h4 className="mb-3">{product.name}</h4>
                {product.code && (
                  <p className="text-muted mb-2">
                    <strong>Código:</strong> {product.code}
                  </p>
                )}
                <p className="text-muted mb-2">
                  <strong>Marca:</strong> {product.brand}
                </p>
                <p className="text-muted mb-3">
                  <strong>Precio:</strong> 
                  <span className="text-success fs-3 fw-bold ms-2">${product.price}</span>
                </p>
                <div className="alert alert-warning py-2" style={{ background: '#0f3460', border: 'none', color: '#ffc107' }}>
                  <small>⚠️ Esta es una tienda de prueba - No se realizan pagos reales</small>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-footer border-secondary">
            <button className="btn btn-success" onClick={onClose}>
              🛒 Comprar (Demo)
            </button>
            <button className="btn btn-secondary" onClick={onClose}>
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};