import TourismCard from "../components/TourismCard";
import Aigul from "../assets/Aigul.avif"
import Kuda from "../assets/kuda.jpg"
import Tortkol from "../assets/tortkol.jpg"
import "../css/Tourism.css";

export default function Tourism() {
  const tourismData = [
    {
      title: "Айгүл гүлү бакчасы",
      description: "Баткендин кооз гүл бакчалары, эс алуу жана сүрөткө тартуу үчүн мыкты жай.",
      image: Aigul
    },
    { 
      title: "Кудаяр хан чеби ичине кандай табышмак катат?",
      description: "Адамдар дубалга кошо тирүүлөй урулган: Хандын Баткенде 6 гектар жерге салдырган чеби",
      image: Kuda
    },
    {
      title: "Төрткүл суу сактагычы.",
      description: "Төрткүл суу сактагычы Баткен районундагы жалгыз суу сактагыч. ",
      image: Tortkol
    }
  ];

  return (
    <section className="tourism-page">
      <h2>Туризм</h2>
      <div className="tourism-grid">
        {tourismData.map((item, idx) => (
          <TourismCard
            key={idx}
            title={item.title}
            description={item.description}
            image={item.image}
          />
        ))}
      </div>
    </section>
  );
}
