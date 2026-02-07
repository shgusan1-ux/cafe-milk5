import React from 'react';
import { useCart } from '../context/CartContext';
import '../styles/cart.css';

const CartDrawer = () => {
    const { isCartOpen, toggleCart, cartItems, removeFromCart, updateQuantity, totalAmount } = useCart();

    return (
        <div className={`cart-overlay ${isCartOpen ? 'open' : ''}`} onClick={toggleCart}>
            <div className="cart-drawer" onClick={e => e.stopPropagation()}>
                <header className="cart-header">
                    <h2 className="cart-title">장바구니</h2>
                    <button className="cart-close-btn" onClick={toggleCart}>&times;</button>
                </header>

                <div className="cart-items">
                    {cartItems.length === 0 ? (
                        <div className="cart-empty">
                            <p>장바구니가 비어있습니다.</p>
                        </div>
                    ) : (
                        cartItems.map(item => (
                            <div key={item.id} className="cart-item">
                                <div className="cart-item-info">
                                    <h3 className="cart-item-name">{item.name}</h3>
                                    <p className="cart-item-price">
                                        {item.price.toLocaleString()}원 × {item.quantity} = {(item.price * item.quantity).toLocaleString()}원
                                    </p>
                                    <div className="cart-item-controls">
                                        <button
                                            className="cart-qty-btn"
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        >-</button>
                                        <span>{item.quantity}</span>
                                        <button
                                            className="cart-qty-btn"
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        >+</button>
                                        <button
                                            className="cart-remove-btn"
                                            onClick={() => removeFromCart(item.id)}
                                        >삭제</button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="cart-footer">
                    <div className="cart-total">
                        <span>총 결제금액</span>
                        <span>{totalAmount.toLocaleString()}원</span>
                    </div>
                    <button
                        className="checkout-btn"
                        onClick={() => alert('결제 기능은 준비중입니다.')}
                        disabled={cartItems.length === 0}
                        style={{ opacity: cartItems.length === 0 ? 0.5 : 1 }}
                    >
                        주문하기
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartDrawer;
