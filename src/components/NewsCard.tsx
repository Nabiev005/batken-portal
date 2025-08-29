import { motion } from "framer-motion";
import "../css/NewsCard.css";
interface NewsCardProps {
  title: string;
  description: string;
  image: string;
  date: string;
}

export default function NewsCard({ title, description, image, date }: NewsCardProps) {
  return (
    <motion.div
      className="news-card"
      whileHover={{ scale: 1.03 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="news-img-wrapper">
        <img src={image} alt={title} className="news-img"/>
      </div>
      <div className="news-content">
        <p className="news-date">{date}</p>
        <h3>{title}</h3>
        <p>{description}</p>
        <button className="read-more">Read more</button>
      </div>
    </motion.div>
  );
}
