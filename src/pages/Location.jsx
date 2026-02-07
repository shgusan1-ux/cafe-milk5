import React from 'react';
import '../styles/location.css';

const Location = () => {
    const address = "부산 남구 용소로8번길 33";
    // Using a public iframe generator format (Standard Google Maps Embed requires API Key, this is a fallback for demo)
    const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
    const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

    const copyAddress = () => {
        navigator.clipboard.writeText(address);
        alert('주소가 복사되었습니다.');
    };

    return (
        <div className="location-page container section-padding">
            <h2 className="section-title">오시는 길</h2>

            <div className="location-content">
                <div className="location-info">
                    <h3 className="location-name">Cafe AION</h3>
                    <p className="location-address">
                        {address}
                        <button className="copy-btn" onClick={copyAddress} aria-label="주소 복사">
                            📋
                        </button>
                    </p>
                    <p className="location-desc">
                        부경대학교 대연캠퍼스 인근,<br />
                        편안하고 아늑한 분위기의 카페입니다.
                    </p>

                    <div className="location-actions">
                        <a href={mapLink} target="_blank" rel="noopener noreferrer" className="map-link-btn">
                            구글맵으로 열기
                        </a>
                    </div>
                </div>

                <div className="map-container">
                    <iframe
                        src={mapSrc}
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        style={{ border: 0 }}
                        allowFullScreen
                        title="Google Map"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default Location;
