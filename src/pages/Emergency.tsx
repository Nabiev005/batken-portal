import { motion } from "framer-motion";
import "../css/Emergency.css";

interface EmergencyContact {
  name: string;
  phone: string;
  icon: string;
}

export default function Emergency() {
  const contacts: EmergencyContact[] = [
    { name: "Тез жардам", phone: "103", icon: "🚑" },
    { name: "Милиция", phone: "102", icon: "👮‍♂️" },
    { name: "Өрт өчүрүү", phone: "101", icon: "🔥" },
    { name: "ӨКМ", phone: "104", icon: "🛡️" },
  ];

  return (
    <div className="emergency">
      <h2>Шашылыш байланыш кызматтары</h2>
      <p>Коопсуздук жана шашылыш байланыш үчүн номурлар</p>
      <div className="emergency-grid">
        {contacts.map((c, i) => (
          <motion.div
            className="emergency-card"
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
          >
            <div className="emergency-icon">{c.icon}</div>
            <h3>{c.name}</h3>
            <p>{c.phone}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
