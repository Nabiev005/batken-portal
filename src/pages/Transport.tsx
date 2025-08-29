import Card from "../components/Card";
import "../css/Transport.css";

export default function Transport() {
  const transports = [
    {
      title: "Баткен → Ош",
      description: "Күн сайын саат 08:00, 14:00 (такси/автобус)",
      icon: "🚖",
      link: "https://maps.app.goo.gl/dE3uZc453ujB5ztg9",
    },
    {
      title: "Баткен → Бишкек",
      description: "Жума сайын: 18:00 (автобус), күн сайын: 16:00 (такси)",
      icon: "🚌",
      link: "https://maps.app.goo.gl/dE3uZc453ujB5ztg9",
    },
    {
      title: "Шаар ичиндеги маршрут",
      description: "1-маршрут: Автовокзал → Университет → Борбордук базар",
      icon: "🚎",
      link: "#",
    },
    {
      title: "Такси кызматы - Baibol Taxi",
      description: "24/7 жеткирүү кызматы: +996 555 123 456",
      icon: "📱",
      link: "#",
    },
  ];

  return (
    <div className="transport">
      <h2>Транспорт жана каттамдар</h2>
      <p>Баткендеги автобустар, таксылар жана шаар ичиндеги маршруттар</p>
      <div className="transport-grid">
        {transports.map((t, i) => (
          <Card
            key={i}
            title={t.title}
            description={t.description}
            icon={t.icon}
            link={t.link}
          />
        ))}
      </div>
    </div>
  );
}
