import React from "react";

function Gallery() {
  const galleryImages = [
    {
      id: 1,
      title: "Турция",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
    {
      id: 2,
      title: "Париж",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    },
    {
      id: 3,
      title: "Рим",
      image: "https://images.unsplash.com/photo-1552832860-cfde47e70fdd",
    },
    {
      id: 4,
      title: "Барселона",
      image: "https://images.unsplash.com/photo-1583884292688-d0213dc5d1a9",
    },
    {
      id: 5,
      title: "Санторини",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff",
    },
    {
      id: 6,
      title: "Венеция",
      image: "https://images.unsplash.com/photo-1514565131-fce0801e5785",
    },
    {
      id: 7,
      title: "Амстердам",
      image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df",
    },
    {
      id: 8,
      title: "Берлин",
      image: "https://images.unsplash.com/photo-1488747807830-63789f68bb65",
    },
    {
      id: 9,
      title: "Прага",
      image: "https://images.unsplash.com/photo-1499856871957-5b06b934db16",
    },
    {
      id: 10,
      title: "Барселона пляж",
      image: "https://images.unsplash.com/photo-1520763185298-1b434c919eba",
    },
    {
      id: 11,
      title: "Константинополь",
      image: "https://images.unsplash.com/photo-1521911573575-5e56dd27c37d",
    },
    {
      id: 12,
      title: "Швейцария",
      image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7",
    },
  ];

  return (
    <main className="gallery-page">
      <div className="page-header">
        <h1>Галерея</h1>
        <p>Вдохновляющие моменты из наших путешествий</p>
      </div>

      <section className="gallery-section">
        <div className="gallery-grid">
          {galleryImages.map((img) => (
            <div key={img.id} className="gallery-item">
              <img src={img.image} alt={img.title} />
              <div className="gallery-overlay">
                <p>{img.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Gallery;
