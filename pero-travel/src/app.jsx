import { useRef } from "react";
import "./App.css";
import { CgCarousel } from "react-icons/cg";
import Image1 from "/videos/image1.png";

export default function App() {
  const sliderRef1 = useRef();
  const sliderRef2 = useRef();

  const scroll1 = (dir) => {
    const width = sliderRef1.current.clientWidth;
    sliderRef1.current.scrollBy({
      left: dir === "left" ? -width / 1.5 : width / 1.5,
      behavior: "smooth",
    });
  };

  const scroll2 = (dir) => {
    const width = sliderRef2.current.clientWidth;
    sliderRef2.current.scrollBy({
      left: dir === "left" ? -width / 1.5 : width / 1.5,
      behavior: "smooth",
    });
  };

  return (
    <>
   
      <div className="hero">
        <header className="header">
          <div className="logo">LOGO</div>

          <nav>
            <a href="#">Главная</a>
            <a href="#">Экскурсии</a>
            <a href="#">Личный кабинет</a>
          </nav>
        </header>

        <div className="content">
          <h1>ПУТЕШЕСТВУЙ</h1>
          <p className="yellow">вместе с</p>
          <h2 className="outline">PERO TRAVEL</h2>
          <button>К экскурсиям →</button>
        </div>
      </div>

    
      <div className="carousel">
        <button className="arrow left" onClick={() => scroll1("left")}>
          ←
        </button>

        <div className="slider" ref={sliderRef1}>
          <div className="card small">
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" />
          </div>

          <div className="card small">
            <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470" />
          </div>

          <div className="card small">
            <img src="https://images.unsplash.com/photo-1493558103817-58b2924bce98" />
          </div>

          <div className="card small">
            <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" />
          </div>
        </div>

        <button className="arrow right" onClick={() => scroll1("right")}>
          →
        </button>
      </div>

      
      <div className="carousel">
        <button className="arrow left" onClick={() => scroll2("left")}>
          ←
        </button>

        <div className="slider" ref={sliderRef2}>
          <div className="card">
            <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4" />
            <div className="card-content">
              <h3>Швейцария</h3>
              <p>Альпы и озера</p>
            </div>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34" />
            <div className="card-content">
              <h3>Бали</h3>
              <p>Храмы и природа</p>
            </div>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828" />
            <div className="card-content">
              <h3>Исландия</h3>
              <p>Водопады</p>
            </div>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1470252649378-9c29740ff023" />
            <div className="card-content">
              <h3>Барселона</h3>
              <p>Город и море</p>
            </div>
          </div>
        </div>

        <button className="arrow right" onClick={() => scroll2("right")}>
          →
        </button>
      </div>
      <img src="http://photos.runawayjuno.com/Travel/Peru/Machu-Picchu/i-z9RL5pT/0/XL/06.08_Salkantay%20Trek-5665-XL.jpg" alt="" className="div99" />
        <div className="div100">
            <h2>О нас</h2>
            <p>
              PeroTravel - Первый онлайн-сервис по <br /> бронированию экскурсий <br /> без
              очередей и операторов.
            </p>
            <p>
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem.
            </p>
          </div>
           <div className="excursions1">
      <h2>Виды экскурсий</h2>

      <div className="grid1">
        <div className="item1">
          <div className="icon1">🚌</div>
          <div>
            <h3>Автобусный тур</h3>
            <p>
              Один из самых насыщенных впечатлениями, доступных по цене и популярных видов отдыха. Во время одной поездки можно посмотреть достопримечательности сразу нескольких городов, причем обойдется это едва ли не в разы дешевле классического экскурсионного тура с ночевками в отелях.
            </p>
          </div>
        </div>

        <div className="item1">
          <div className="icon1">🚙</div>
          <div>
            <h3>Джиппинг</h3>
            <p>
              Это путешествие на автомобилях высокой проходимости с преодолением естественных препятствий, это экстремальный вид спорта и отдыха, представляющий собой прохождение туристического маршрута по бездорожью на автомобилях.
            </p>
          </div>
        </div>

        <div className="item1">
          <div className="icon1">⛵</div>
          <div>
            <h3>Яхтинг</h3>
            <p>
              Это то же, что круиз на лайнере или прогулка на пароме, только на яхте больше свободы, размеры судна в разы меньше, нет назойливой команды, можно самостоятельно почувствовать себя капитаном, достать за штурвалом. Именно здесь вы почувствуете величайшие просторы черного моря.
            </p>
          </div>
        </div>

        <div className="item1">
          <div className="icon1">🏞️</div>
          <div>
            <h3>Каньонинг</h3>
            <p>
              Это экстремально-спортивный вид отдыха, который заключается в преодолении каньонов (обводненных или нет) при помощи альпинистского и иного снаряжения, а иногда и вброд, но без лодок или иных плавсредств.
            </p>
          </div>
        </div>
      </div>

      <p className="bottom-text1">
        Выбирайте на нашем сайте экскурсию, которая подходит именно вам и записывайтесь онлайн без очередей, просто и быстро!
      </p>

      <button className="btn1">К экскурсиям →</button>
    </div>
    


    <div className="gallery-wrapper3">
    
      <div className="gallery-header3">
        <h2 className="gallery-title3">Галерея</h2>
        <a href="#" className="gallery-link3">Смотреть все</a>
      </div>

     
      <div className="gallery-grid3">
        
        
        <div className="gallery-item item-lake3">
          <img src= {Image1} alt="" />
        </div>

       
        <div className="gallery-item item-waterfall3">
          <img src="/video/image2.png" alt="" />
        </div>

       
        <div className="gallery-item item-quad3">
          <img src="/video/image3.png" alt="" />
        </div>

        
        <div className="gallery-item item-sunset3">
          <img src="/video/image4.png" alt="" />
        </div>

        
        <div className="gallery-item item-horse3">
          <img src="/video/image5.png" alt="" />
        </div>

      
        <div className="gallery-item item-arch3">
          <img src="/video/image6.png" alt="" />
        </div>

        
        <div className="gallery-item item-town3">
          <img src="/video/image7.png" alt="" />
        </div>

       
        <div className="gallery-item item-coast3">
          <img src="/video/image8.png" alt="" />
        </div>

      </div>
    </div>
    </>
  );
}