import { motion } from "framer-motion";
import "../css/TourismCard.css";

interface TourismCardProps {
  title: string;
  description: string;
  image: string;
}

export default function TourismCard({ title, description, image }: TourismCardProps) {
  return (
    <motion.div
      className="tourism-card"
      whileHover={{ scale: 1.03 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="tourism-img-wrapper">
        <img src={image} alt={title} className="tourism-img"/>
      </div>
      <div className="tourism-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <button className="tourism-btn">Read more</button>
      </div>
    </motion.div>
  );
}
