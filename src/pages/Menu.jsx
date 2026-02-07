import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import ProductDetailModal from '../components/ProductDetailModal';
import '../styles/menu.css';

const MENU_DATA = {
    coffee: [
        { id: 'c1', name: '아메리카노', price: 2000, image: '/images/americano.png' },
        { id: 'c2', name: '에스프레소', price: 2000, image: '/images/americano.png' },
        { id: 'c3', name: '바닐라라떼', price: 3500, image: '/images/vanilla_latte.png' },
        { id: 'c4', name: '말차라떼', price: 4000, image: '/images/matcha_latte.png' },
        { id: 'c5', name: '카라멜마끼아또', price: 3800, image: '/images/caramel_macchiato.png' },
        { id: 'c6', name: '카페라떼', price: 3000, image: '/images/vanilla_latte.png' },
        { id: 'c7', name: '카페모카', price: 3800, image: '/images/caramel_macchiato.png' },
        { id: 'c8', name: '콜드브루', price: 3000, image: '/images/americano.png' },
    ],
    dessert: [
        { id: 'd1', name: '두바이쫀득쿠키', price: 4500, image: '/images/cookie.png' },
        { id: 'd2', name: '앙금빵', price: 2000, image: '/images/anggeumbbang.png' },
        { id: 'd3', name: '베이글', price: 2500, image: '/images/bagel.png' },
        { id: 'd4', name: '크루아상', price: 2800, image: '/images/croissant.png' },
        { id: 'd5', name: '소금빵', price: 2500, image: '/images/salt_bread.png' },
        { id: 'd6', name: '도넛', price: 2000, image: '/images/donut.png' },
        { id: 'd7', name: '치즈케이크', price: 5000, image: '/images/cheesecake.png' },
        { id: 'd8', name: '티라미스 케이크', price: 5500, image: '/images/tiramisu.png' },
    ],
};

const Menu = () => {
    const [activeTab, setActiveTab] = useState('coffee');
    const [selectedProduct, setSelectedProduct] = useState(null);

    const handleTabClick = (tab) => {
        setActiveTab(tab);
        window.scrollTo(0, 0);
    };

    return (
        <div className="menu-page">
            <div className="menu-tabs">
                <button
                    className={`tab-btn ${activeTab === 'coffee' ? 'active' : ''}`}
                    onClick={() => handleTabClick('coffee')}
                >
                    Coffee
                </button>
                <button
                    className={`tab-btn ${activeTab === 'dessert' ? 'active' : ''}`}
                    onClick={() => handleTabClick('dessert')}
                >
                    Dessert
                </button>
            </div>

            <div className="container section-padding">
                <div className="menu-grid">
                    {MENU_DATA[activeTab].map((item) => (
                        <ProductCard
                            key={item.id}
                            name={item.name}
                            price={item.price}
                            image={item.image}
                            onClick={() => setSelectedProduct(item)}
                        />
                    ))}
                </div>
            </div>

            <ProductDetailModal
                isOpen={!!selectedProduct}
                onClose={() => setSelectedProduct(null)}
                product={selectedProduct}
            />
        </div>
    );
};

export default Menu;
