import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import '../styles/modal.css';

const ProductDetailModal = ({ isOpen, onClose, product }) => {
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();

    useEffect(() => {
        if (isOpen) setQuantity(1);
    }, [isOpen]);

    if (!isOpen || !product) return null;

    const handleAddToCart = () => {
        addToCart(product, quantity);
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose}>&times;</button>

                <div className="detail-image-container">
                    {product.image ? (
                        <img src={product.image} alt={product.name} className="detail-image" />
                    ) : (
                        <div className="detail-image" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e0e0e0', color: '#888' }}>
                            이미지 준비중
                        </div>
                    )}
                </div>

                <div className="detail-info">
                    <h2 className="detail-name">{product.name}</h2>
                    <p className="detail-price">{product.price.toLocaleString()}원</p>
                    <p className="detail-desc">
                        풍부한 맛과 향을 자랑하는 Cafe AION의 시그니처 메뉴입니다.
                        <br />(제품 설명 예시 텍스트입니다.)
                    </p>
                </div>

                <div className="quantity-control">
                    <span>수량</span>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <button className="qty-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                        <span style={{ margin: '0 1rem', fontWeight: 'bold' }}>{quantity}</span>
                        <button className="qty-btn" onClick={() => setQuantity(q => q + 1)}>+</button>
                    </div>
                </div>

                <button className="add-btn" onClick={handleAddToCart}>
                    {quantity}개 담기 ({(product.price * quantity).toLocaleString()}원)
                </button>
            </div>
        </div>
    );
};

export default ProductDetailModal;
