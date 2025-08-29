import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Transport from "./pages/Transport";
import News from "./pages/News";
import Tourism from "./pages/Tourism";
import Emergency from "./pages/Emergency";
import "./App.css";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="background-overlay"></div>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  const pageTransition = {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 },
    transition: { duration: 0.5 },
  };

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<motion.div {...pageTransition}><Home /></motion.div>} />
        <Route path="/services" element={<motion.div {...pageTransition}><Services /></motion.div>} />
        <Route path="/transport" element={<motion.div {...pageTransition}><Transport /></motion.div>} />
        <Route path="/news" element={<motion.div {...pageTransition}><News /></motion.div>} />
        <Route path="/tourism" element={<motion.div {...pageTransition}><Tourism /></motion.div>} />
        <Route path="/emergency" element={<motion.div {...pageTransition}><Emergency /></motion.div>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <AnimatedRoutes />
      </Layout>
    </BrowserRouter>
  );
}
