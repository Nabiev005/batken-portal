import { motion } from "framer-motion";
import "../css/Card.css";

interface CardProps {
  title: string;
  description: string;
  icon: string;
  link: string;
}

export default function Card({ title, description, icon, link }: CardProps) {
  return (
    <motion.a
      href={link}
      className="card"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </motion.a>
  );
}
