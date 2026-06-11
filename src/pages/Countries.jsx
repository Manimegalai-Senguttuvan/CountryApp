import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";


export default function Countries() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,cca3,capital,region,latlng"
    )
      .then((res) => res.json())
      .then((data) => setCountries(data));
  }, []);

 const filtered = countries.filter((c) => {
  const name = c?.name?.common?.toLowerCase() || "";
  const capital = c?.capital?.[0]?.toLowerCase() || "";
  const code = c?.cca3?.toLowerCase() || "";

  return (
    name.includes(search.toLowerCase()) ||
    capital.includes(search.toLowerCase()) ||
    code.includes(search.toLowerCase())
  );
});
  return (
    <div className="page">
      <div className="marquee" style={{height:'100px',marginTop:'0px'}}>
        <div className="marquee-text" >
            <pre style={{fontFamily: '"Great Vibes", cursive', fontSize: '2.5rem',padding:'0%',height:'10px' }}>Every country has a story.  Find yours. Start your journey here. </pre>
        </div>
      </div>


<div className="search-container" style={{ borderRadius: '300px' }}>
  <input
    className="search"
    placeholder="Search country or capital..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>

      <div className="grid">
      {filtered.map((c) => (
  <Link to={`/country/${c.cca3}`} key={c.cca3} className="card">
    
    <img src={c.flags?.png} alt={c.name.common} />

    <h3>{c.name.common}</h3>
    
    <p>Capital: {c.capital?.[0]}</p>
    <p>Region: {c.region}</p>

  </Link>
))}
      </div>
    </div>
  );
}