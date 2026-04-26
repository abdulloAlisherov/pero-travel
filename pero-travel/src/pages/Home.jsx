import React from "react";

function Home() {
  return (
    <main>
      <section className="hero">
        <h1>Путешествуй с Pero Travel</h1>
        <p>Лучшие туры по всему миру</p>
        <button>Выбрать тур</button>
      </section>

      <section className="section">
        <h2>Популярные направления</h2>

        <div className="cards">
          <div className="card">
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" alt="Турция" />
            <h3>Турция</h3>
            <p>Откройте красоту турецкого побережья</p>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff" alt="Италия" />
            <h3>Италия</h3>
            <p>История и культура в центре Европы</p>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad" alt="Франция" />
            <h3>Франция</h3>
            <p>Город света и любви ждет вас</p>
          </div>
        </div>
      </section>

      <section className="section stats">
        <div className="stat">
          <h3>150+</h3>
          <p>Направлений</p>
        </div>
        <div className="stat">
          <h3>10000+</h3>
          <p>Довольных путешественников</p>
        </div>
        <div className="stat">
          <h3>50+</h3>
          <p>Лет опыта</p>
        </div>
      </section>
    </main>
  );
}

export default Home;
