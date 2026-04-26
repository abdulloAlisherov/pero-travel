import React, { useState } from "react";

function Contacts() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Форма отправлена:", formData);
    alert("Спасибо за сообщение! Мы свяжемся с вами в ближайшее время.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <main className="contacts-page">
      <div className="page-header">
        <h1>Контакты</h1>
        <p>Свяжитесь с нами для получения дополнительной информации</p>
      </div>

      <section className="contacts-section">
        <div className="contacts-container">
          <div className="contact-info">
            <h2>Информация о компании</h2>

            <div className="info-block">
              <h3>📍 Адрес</h3>
              <p>Москва, ул. Тверская, 9</p>
              <p>Россия, 123456</p>
            </div>

            <div className="info-block">
              <h3>📞 Телефон</h3>
              <p>+7 (495) 123-45-67</p>
              <p>+7 (495) 123-45-68</p>
              <p>Горячая линия: 1-800-PERO-123</p>
            </div>

            <div className="info-block">
              <h3>✉️ Email</h3>
              <p>
                <a href="mailto:info@perotravel.ru">info@perotravel.ru</a>
              </p>
              <p>
                <a href="mailto:bookings@perotravel.ru">bookings@perotravel.ru</a>
              </p>
              <p>
                <a href="mailto:support@perotravel.ru">support@perotravel.ru</a>
              </p>
            </div>

            <div className="info-block">
              <h3>🕐 Режим работы</h3>
              <p>Пн-Пт: 09:00 - 18:00</p>
              <p>Сб: 10:00 - 16:00</p>
              <p>Вс: Выходной</p>
            </div>

            <div className="info-block">
              <h3>Следите за нами</h3>
              <div className="social-links">
                <a href="#">Facebook</a>
                <a href="#">Instagram</a>
                <a href="#">Twitter</a>
                <a href="#">YouTube</a>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <h2>Форма обратной связи</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Имя:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ваше полное имя"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Телефон:</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+7 (___) ___-__-__"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Сообщение:</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Напишите вашу сообщение..."
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Отправить сообщение
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="map-section">
        <h2>Найти нас на карте</h2>
        <div className="map-placeholder">
          
        </div>
      </section>
    </main>
  );
}

export default Contacts;
