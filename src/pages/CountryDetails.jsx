import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

/* ---------------- MAP ---------------- */
function FlyToCountry({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.flyTo(position, 4, { duration: 2 });
    }
  }, [position, map]);

  return null;
}

/* ---------------- TIMEZONE FIX (REAL WORLD) ---------------- */
const getTimeZone = async (lat, lon) => {
  try {
    const res = await fetch(
      `https://api.geoapify.com/v1/timezone?lat=${lat}&lon=${lon}&apiKey=YOUR_KEY`
    );
    const data = await res.json();
    return data?.features?.[0]?.properties?.timezone?.name || "UTC";
  } catch {
    return "UTC";
  }
};

/* ---------------- BACKGROUND ---------------- */
const getBackground = (name) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  const colors = [
    "linear-gradient(135deg,#0f172a,#1e3a8a)",
    "linear-gradient(135deg,#1b4332,#2d6a4f)",
    "linear-gradient(135deg,#3a0ca3,#240046)",
    "linear-gradient(135deg,#7f1d1d,#1f2937)",
    "linear-gradient(135deg,#0b1320,#111827)",
  ];

  return colors[Math.abs(hash) % colors.length];
};

export default function CountryDetails() {
  const { code } = useParams();
  const navigate = useNavigate();

  const [country, setCountry] = useState(null);
  const [weather, setWeather] = useState(null);
  const [time, setTime] = useState("");
const [timezone, setTimezone] = useState("UTC");
  /* ---------------- FETCH COUNTRY ---------------- */
  useEffect(() => {
  fetch(`https://restcountries.com/v3.1/alpha/${code}`)
    .then((res) => res.json())
    .then(async (data) => {
      const c = data?.[0];
      setCountry(c);

      if (c?.capitalInfo?.latlng) {
        const [lat, lon] = c.capitalInfo.latlng;

        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`
        );

        const data = await res.json();

        setWeather(data.current_weather);

        // 🔥 THIS IS THE REAL FIX
        setTimezone(data.timezone);
      }
    });
}, [code]);

  /* ---------------- CLOCK (PER COUNTRY FIXED) ---------------- */
 useEffect(() => {
  if (!timezone) return;

  const update = () => {
    const now = new Date();

    const formatted = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(now);

    setTime(formatted);
  };

  update();
  const interval = setInterval(update, 1000);

  return () => clearInterval(interval);
}, [timezone]);

  if (!country) return <div className="loading">Loading...</div>;

  const position = country.latlng || [20, 0];

  return (
    <div
      className="country-page"
      style={{
        background: getBackground(country.name.common),
        minHeight: "100vh",
        color: "white",
        padding: "20px",
      }}
    >
      {/* TOP BAR */}
      <motion.div
        className="topbar"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <button onClick={() => navigate(-1)} className="back-btn">
          ← Back
        </button>

        <div className="clock">🕒 {time}</div>
      </motion.div>

      {/* RUNNING TEXT */}
      <div className="marquee">
        <div className="marquee-text" >
            <pre style={{fontFamily: '"Great Vibes", cursive', fontSize: '2.5rem',padding:'0%',height:'10px' }}>Jobs  fill  your  pocket,  but  adventures  fill  your  soul </pre>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="grid-layout">
        {/* LEFT PANEL */}
        <div className="left-panel">
          <h1>{country.name.common}</h1>

          <div className="info-grid">
            <p>📍 Capital: {country.capital?.[0]}</p>
            <p>🌍 Region: {country.region}</p>
            <p>🏙 Subregion: {country.subregion}</p>
            <p>👥 Population: {country.population?.toLocaleString()}</p>
            <p>📏 Area: {country.area} km²</p>
            <p>🗣 Languages: {country.languages ? Object.values(country.languages).join(", ") : "N/A"}</p>
            <p>💱 Currency: {country.currencies ? Object.values(country.currencies)[0]?.name : "N/A"}</p>
            <p>🌐 Continent: {country.continents?.[0]}</p>
            <p>📞 Code: {country.cca2}</p>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel" >
          <motion.img
            src={country.flags?.png}
            className="flag"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          />

          <div className="weather-box">
            🌦 Weather:{" "}
            {weather
              ? `${weather.temperature}°C | ${weather.windspeed} km/h`
              : "Loading..."}
          </div>
        </div>
      </div>

      {/* MAP */}
      <div className="map-box">
        <MapContainer center={position} zoom={3} style={{ height: 320 }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <FlyToCountry position={position} />
          <Marker position={position}>
            <Popup>{country.name.common}</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}