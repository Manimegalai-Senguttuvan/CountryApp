import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function CountryCard({ country }) {
  const navigate = useNavigate();

  return (
    <motion.div
      className="country-card"
      onClick={() => navigate(`/country/${country.cca3}`)}
      whileHover={{
        scale: 1.05,
        rotateX: 8,
        rotateY: -8,
        boxShadow: "0px 25px 50px rgba(0,0,0,0.5)",
      }}
      whileTap={{ scale: 0.97 }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        type: "spring",
        stiffness: 120,
      }}
    >
      {/* BACKGROUND GLOW */}
      <div className="glow" />

      {/* FLAG ANIMATION */}
      <motion.img
        src={country.flags?.png}
        className="card-flag"
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 1, -1, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
        }}
      />

      {/* CONTENT */}
      <div className="card-content">
        <h3>{country.name.common}</h3>
        <p>🌍 {country.region}</p>
        <p>👥 {country.population.toLocaleString()}</p>
      </div>

      {/* FLOATING LIGHT EFFECT */}
      <div className="light-effect" />
    </motion.div>
  );
}