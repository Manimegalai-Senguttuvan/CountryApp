import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="about-page">
      <motion.h1 className="typewriter"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        🌍 About Country Explorer
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Country Explorer is a modern React web application built using the REST Countries API.
        It allows users to explore countries around the world with rich details like flags,
        population, capital cities, and interactive maps.
      </motion.p>

      <motion.div
        className="about-grid"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="about-card">🌐 Real-time API Data</div>
        <div className="about-card">🗺 Interactive Maps</div>
        <div className="about-card">⚡ Fast Search System</div>
        <div className="about-card">🎨 Modern UI Design</div>
      </motion.div>

      <motion.p
        className="footer-note"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        Built with React, Framer Motion & Leaflet ❤️
      </motion.p>
    </div>
  );
}