import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import ProductDetailModal from '../components/ProductDetailModal';
import '../styles/home.css';

const RECOMMENDATIONS = [
    { id: 1, name: '아메리카노', price: 2000, category: 'coffee', image: '/images/americano.png' },
    { id: 2, name: '두바이쫀득쿠키', price: 4500, category: 'dessert', image: '/images/cookie.png' },
    { id: 3, name: '말차라떼', price: 4000, category: 'coffee', image: '/images/matcha_latte.png' },
    { id: 4, name: '소금빵', price: 2500, category: 'dessert', image: '/images/salt_bread.png' },
    { id: 5, name: '콜드브루', price: 3000, category: 'coffee', image: '/images/americano.png' },
    { id: 6, name: '티라미스 케이크', price: 5500, category: 'dessert', image: '/images/tiramisu.png' },
];

const Home = () => {
    const [selectedProduct, setSelectedProduct] = useState(null);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <img src="/images/cafe-aion.png" alt="Cafe AION" className="hero-image" />
                </div>
            </section>

            {/* Recommendations Section */}
            <section className="container section-padding">
                <h2 className="section-title">Recommended for You</h2>
                <div className="product-grid">
                    {RECOMMENDATIONS.map((item) => (
                        <ProductCard
                            key={item.id}
                            name={item.name}
                            price={item.price}
                            image={item.image}
                            onClick={() => setSelectedProduct(item)}
                        />
                    ))}
                </div>
            </section>

            {/* Detail Modal */}
            <ProductDetailModal
                isOpen={!!selectedProduct}
                onClose={() => setSelectedProduct(null)}
                product={selectedProduct}
            />
        </div>
    );
};

export default Home;
