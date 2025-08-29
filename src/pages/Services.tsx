import Card from "../components/Card";
import "../css/Services.css";

export default function Services() {
  const services = [
    {
      title: "Дүкөн - Баткен Маркет",
      description: "Ар кандай азык-түлүк, кийим-кече",
      icon: "🛒",
      link: "https://share.google/qQmHJel2yzfQ5NOZi",
    },
    {
      title: "Ресторан - Айкөл grand",
      description: "Мыкты шарттагы ресторан",
      icon: "☕",
      link: "https://maps.app.goo.gl/GWTojS7z6cdSuS6W9",
    },
    {
      title: "Дарыкана - ШИФА",
      description: "Дары-дармектер жана кеңеш берүү",
      icon: "💊",
      link: "#",
    },
    {
      title: "Уста - Электрик Азамат",
      description: "Үй шартында электр иштерин жасайт",
      icon: "🔌",
      link: "#",
    },
  ];

  return (
    <div className="services">
      <h2>Кызмат көрсөтүүлөр</h2>
      <p>Баткен шаарындагы дүкөндөр, кафелер, уста жана башка кызматтар</p>
      <div className="services-grid">
        {services.map((s, i) => (
          <Card
            key={i}
            title={s.title}
            description={s.description}
            icon={s.icon}
            link={s.link}
          />
        ))}
      </div>
    </div>
  );
}
