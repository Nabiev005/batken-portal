import Card from "../components/Card";
import "../css/Home.css";

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>🌍 AiNabi Batken Portal</h1>
        <p>Баткен шаарынын биринчи санариптик порталы</p>
      </section>

      <section className="grid">
        <Card
          title="Кызмат көрсөтүүлөр"
          description="Дүкөндөр, кафелер, уста жана башка кызматтар"
          icon="🏪"
          link="/services"
        />
        <Card
          title="Транспорт"
          description="Маршрут, такси жана автобус каттамдары"
          icon="🚌"
          link="/transport"
        />
        <Card
          title="Жаңылыктар"
          description="Шаардагы акыркы кабарлар жана жарыялар"
          icon="📰"
          link="/news"
        />
        <Card
          title="Туризм"
          description="Айгүл гүлү жана Баткендин кооз жерлери"
          icon="⛰️"
          link="/tourism"
        />
        <Card
          title="Шашылыш байланыш"
          description="Тез жардам, милиция, өрт өчүрүү кызматтары"
          icon="🚨"
          link="/emergency"
        />
      </section>
    </div>
  );
}
