import React from 'react';
import '../styles/index.css';

const ProductCard = ({ image, name, price, onClick }) => {
    return (
        <div className="product-card" onClick={onClick}>
            <div className="product-image-container">
                {/* Placeholder for image if no actual image provided */}
                <div className="product-image-placeholder" style={{ backgroundColor: '#e0e0e0', width: '100%', paddingBottom: '100%' }}>
                    {image && <img src={image} alt={name} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} />}
                    {!image && <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: '#888' }}>IMG</span>}
                </div>
                <div className="add-overlay">
                    <span>+ 담기</span>
                </div>
            </div>
            <div className="product-info">
                <h3 className="product-name">{name}</h3>
                {price && <p className="product-price">{price.toLocaleString()}원</p>}
            </div>
        </div>
    );
};

export default ProductCard;
