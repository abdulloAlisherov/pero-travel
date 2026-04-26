import React, { useState } from "react";

function Reviews() {
  const [reviews] = useState([
    {
      id: 1,
      name: "Иван Петров",
      rating: 5,
      date: "20 февраля 2026",
      text: "Потрясающее путешествие в Турцию! Все было организовано на высочайшем уровне. Отличное соотношение цены и качества.",
      tour: "Турция - Анталья",
    },
    {
      id: 2,
      name: "Мария Сидорова",
      rating: 5,
      date: "15 февраля 2026",
      text: "Мечтала о Париже всю жизнь. Pero Travel сделал мою мечту реальностью. Спасибо за внимание к деталям!",
      tour: "Франция - Париж",
    },
    {
      id: 3,
      name: "Алексей Иванов",
      rating: 4,
      date: "10 февраля 2026",
      text: "Отличное путешествие в Рим. Гиды были очень знающими и дружелюбными. Единственное - жарко в июне.",
      tour: "Италия - Рим",
    },
    {
      id: 4,
      name: "Елена Волкова",
      rating: 5,
      date: "5 февраля 2026",
      text: "Санторини превзошел все мои ожидания! Закаты, греческая еда, люди... все было идеально. Спасибо Pero Travel!",
      tour: "Греция - Санторини",
    },
    {
      id: 5,
      name: "Дмитрий Смирнов",
      rating: 4,
      date: "28 января 2026",
      text: "Хорошее путешествие в Барселону. Города красивый, туры интересные. Может быть больше свободного времени?",
      tour: "Испания - Барселона",
    },
    {
      id: 6,
      name: "Анна Королева",
      rating: 5,
      date: "20 января 2026",
      text: "Египет - это невероятно! Пирамиды, Нил, история... все в одном месте. Pero Travel - лучший выбор!",
      tour: "Египет - Каир и Гиза",
    },
  ]);

  const renderStars = (rating) => {
    return (
      <div className="stars">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < rating ? "star filled" : "star"}>
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <main className="reviews-page">
      <div className="page-header">
        <h1>Отзывы путешественников</h1>
        <p>Что говорят наши клиенты о Pero Travel</p>
      </div>

      <section className="reviews-section">
        <div className="reviews-container">
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <div>
                  <h3>{review.name}</h3>
                  <p className="tour-name">{review.tour}</p>
                </div>
                {renderStars(review.rating)}
              </div>
              <p className="review-date">{review.date}</p>
              <p className="review-text">{review.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="leave-review">
        <h2>Оставить отзыв</h2>
        <form className="review-form">
          <input type="text" placeholder="Ваше имя" />
          <select>
            <option>Выберите тур</option>
            <option>Турция - Анталья</option>
            <option>Франция - Париж</option>
            <option>Италия - Рим</option>
            <option>Испания - Барселона</option>
            <option>Греция - Санторини</option>
            <option>Египет - Каир и Гиза</option>
          </select>
          <select>
            <option>Оценка</option>
            <option>5 звезд</option>
            <option>4 звезды</option>
            <option>3 звезды</option>
            <option>2 звезды</option>
            <option>1 звезда</option>
          </select>
          <textarea placeholder="Ваш отзыв"></textarea>
          <button type="submit">Отправить отзыв</button>
        </form>
      </section>
    </main>
  );
}

export default Reviews;
