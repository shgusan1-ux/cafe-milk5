import React, { useState } from 'react';
import '../styles/layout.css';

const Help = () => {
    const [formData, setFormData] = useState({
        title: '',
        content: ''
    });
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.title || !formData.content) {
            alert('제목과 내용을 모두 입력해주세요.');
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch('https://hook.eu1.make.com/3m8vm1598trd5v7vt0vgqueg00000000', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...formData,
                    submittedAt: new Date().toISOString(),
                    source: 'Cafe AION Help Form'
                }),
            });

            if (response.ok) {
                alert('문의가 성공적으로 전송되었습니다. 확인 후 답변 드리겠습니다.');
                setFormData({ title: '', content: '' });
            } else {
                throw new Error('전송에 실패했습니다.');
            }
        } catch (error) {
            console.error('전송 에러:', error);
            alert('문의 전송 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="help-container">
            <div className="help-content">
                <h1>Help & Support</h1>
                <p>카페 아이온에 대해 궁금한 점이나 의견이 있으시면 아래 폼을 통해 남겨주세요.</p>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="title">제목</label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="제목을 입력하세요"
                            required
                            disabled={isLoading}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="content">내용</label>
                        <textarea
                            id="content"
                            name="content"
                            value={formData.content}
                            onChange={handleChange}
                            placeholder="문의하실 내용을 상세히 적어주세요"
                            rows="8"
                            required
                            disabled={isLoading}
                        ></textarea>
                    </div>
                    <button type="submit" className="submit-btn" disabled={isLoading}>
                        {isLoading ? '전송 중...' : '전송하기'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Help;
