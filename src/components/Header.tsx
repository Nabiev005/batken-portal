import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import "../css/Header.css";

export default function Header() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Үй", path: "/" },
    { name: "Кызматтар", path: "/services" },
    { name: "Транспорт", path: "/transport" },
    { name: "Жаңылыктар", path: "/news" },
    { name: "Туризм", path: "/tourism" },
    { name: "Өзгөчө кырдаалдар", path: "/emergency" },
  ];

  return (
    <motion.header
      className="header"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="logo">🌍 AiNabi Batken Portal</div>

      <nav className={`nav-links ${open ? "open" : ""}`}>
        {links.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={location.pathname === link.path ? "active" : ""}
            onClick={() => setOpen(false)} // мобилде меню жабылат
          >
            {link.name}
          </Link>
        ))}
      </nav>

      <div className="hamburger" onClick={() => setOpen(!open)}>
        <div className={`bar ${open ? "open" : ""}`}></div>
        <div className={`bar ${open ? "open" : ""}`}></div>
        <div className={`bar ${open ? "open" : ""}`}></div>
      </div>
    </motion.header>
  );
}
