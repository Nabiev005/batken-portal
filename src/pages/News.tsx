import NewsCard from "../components/NewsCard";
import Park from "../assets/park.jpeg";
import Bus from "../assets/Bus.jpg";
import Aigul from "../assets/Aigul.avif"
import "../css/News.css";
export default function News() {
  const newsData = [
    {
      title: "Баткенде жаңы парк ачылды",
      description: "Баткен шаарынын борборунда жаңы парк ачылып, жарандар эс ала алышат.",
      image: Park,
      date: "2025-08-29"
    },
    {
      title: "Автобус маршруттары жаңыртылды",
      description: "Баткен шаарындагы коомдук транспорттун жаңы маршруттары ишке кирди.",
      image: Bus,
      date: "2025-08-28"
    },
    {
      title: "Айгүл гүлү фестивалы",
      description: "Баткендин кооз жерлеринде Айгүл гүлү фестивалы өттү.",
      image: Aigul,
      date: "2025-08-27"
    }
  ];

  return (
    <section className="news-page">
      <h2>Жаңылыктар</h2>
      <div className="news-grid">
        {newsData.map((item, idx) => (
          <NewsCard
            key={idx}
            title={item.title}
            description={item.description}
            image={item.image}
            date={item.date}
          />
        ))}
      </div>
    </section>
  );
}
