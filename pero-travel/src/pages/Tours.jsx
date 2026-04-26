import React, { useState } from "react";

function Tours() {
  const [tours] = useState([
    {
      id: 1,
      name: "Турция - Анталья",
      duration: "7 дней",
      price: "$999",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      description: "Пляжный отдых и экскурсии по древним руинам",
    },
    {
      id: 2,
      name: "Франция - Париж",
      duration: "5 дней",
      price: "$1299",
      image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad",
      description: "Культура, искусство и памятники мировой истории",
    },
    {
      id: 3,
      name: "Италия - Рим",
      duration: "6 дней",
      price: "$1099",
      image: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff",
      description: "Древние памятники и изысканная итальянская кухня",
    },
    {
      id: 4,
      name: "Испания - Барселона",
      duration: "5 дней",
      price: "$899",
      image: "https://images.unsplash.com/photo-1583884292688-d0213dc5d1a9",
      description: "Архитектура Гауди и средиземноморское побережье",
    },
    {
      id: 5,
      name: "Греция - Санторини",
      duration: "6 дней",
      price: "$1199",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff",
      description: "Закаты Эгейского моря и белоснежная архитектура",
    },
    {
      id: 6,
      name: "Египет - Каир и Гиза",
      duration: "8 дней",
      price: "$1399",
      image: "https://images.unsplash.com/photo-1537221565977-04cd53f4137f",
      description: "Древние пирамиды и чувство истории",
    },
  ]);

  return (
    <main className="tours-page">
      <div className="page-header">
        <h1>Наши туры</h1>
        <p>Выберите из более чем 150 направлений по всему миру</p>
      </div>

      <section className="tours-section">
        <div className="tours-grid">
          {tours.map((tour) => (
            <div key={tour.id} className="tour-card">
              <img src={tour.image} alt={tour.name} />
              <div className="tour-info">
                <h3>{tour.name}</h3>
                <p className="description">{tour.description}</p>
                <div className="tour-details">
                  <span className="duration">⏱ {tour.duration}</span>
                  <span className="price">{tour.price}</span>
                </div>
                <button className="book-btn">Подробнее</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Tours;
