import React from 'react'

const About = () => {
  return (
    <div className="about">
      <div className="about-container">
        <h1>🎯 Hakkımızda</h1>
        
        <section className="about-section">
          <h2>📚 Bu Proje Hakkında</h2>
          <p>
            Bu blog uygulaması, React Router v6, Dynamic Routing ve useParams 
            konularını öğrenmek ve pekiştirmek amacıyla geliştirilmiştir.
          </p>
        </section>

        <section className="about-section">
          <h2>🛠️ Kullanılan Teknolojiler</h2>
          <div className="tech-grid">
            <div className="tech-item">
              <span className="tech-icon">⚛️</span>
              <h3>React</h3>
              <p>Component-based UI kütüphanesi</p>
            </div>
            <div className="tech-item">
              <span className="tech-icon">🛤️</span>
              <h3>React Router v6</h3>
              <p>Client-side routing çözümü</p>
            </div>
            <div className="tech-item">
              <span className="tech-icon">🎣</span>
              <h3>React Hooks</h3>
              <p>useState, useEffect, useParams, useNavigate</p>
            </div>
            <div className="tech-item">
              <span className="tech-icon">🎨</span>
              <h3>CSS3</h3>
              <p>Modern stil ve animasyonlar</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>📖 Öğrenilen Konular</h2>
          <ul className="topics-list">
            <li>✅ BrowserRouter, Routes, Route kurulumu</li>
            <li>✅ Link ve NavLink ile navigasyon</li>
            <li>✅ Dynamic routing (/blog/:id)</li>
            <li>✅ useParams ile URL parametrelerine erişim</li>
            <li>✅ useNavigate ile programatik navigasyon</li>
            <li>✅ Conditional rendering (loading, not found)</li>
            <li>✅ Component yapısı ve props kullanımı</li>
            <li>✅ map() ile liste render etme</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>🚀 Proje Yapısı</h2>
          <pre className="code-block">
{`src/
├── components/
│   ├── Navbar.jsx      # NavLink kullanımı
│   ├── BlogCard.jsx    # Link ile dinamik yönlendirme
│   └── Footer.jsx
├── pages/
│   ├── Home.jsx        # Blog listesi
│   ├── BlogDetail.jsx  # useParams kullanımı
│   └── About.jsx       # Statik sayfa
├── data/
│   └── blogs.js        # Blog verileri
└── App.js              # Router yapılandırması`}
          </pre>
        </section>
      </div>
    </div>
  );
};

export default About