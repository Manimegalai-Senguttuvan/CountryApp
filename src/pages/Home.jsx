import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="home-bg">
      <motion.div
        className="home-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1> Explore the World</h1>
        <p>Discover countries, flags, maps and details instantly</p>

        <Link to="/countries" className="btn">
          🚀 Start Exploring
        </Link>
      </motion.div>
    </div>
  );
}