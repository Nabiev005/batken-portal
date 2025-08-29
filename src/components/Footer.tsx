import { motion } from "framer-motion";
import "../css/Footer.css";

export default function Footer() {
  return (
    <motion.footer
      className="footer"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <p>© {new Date().getFullYear()} AiNabi Batken Portal. Бардык укуктар сакталган.</p>
      <div className="socials">
        <a href="https://www.instagram.com/aibek__dev/" aria-label="Instagram">Instagram</a>
        <a href="ajbeknabiev90@gmail.com" aria-label="Email">✉️</a>
        <a href="https://t.me/aibek__dev" aria-label="Telegram">💬</a>
      </div>
    </motion.footer>
  );
}
