import { createContext, useContext, useState } from "react";

const FavContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  const toggleFav = (country) => {
    const exists = favorites.find((c) => c.cca3 === country.cca3);

    if (exists) {
      setFavorites(favorites.filter((c) => c.cca3 !== country.cca3));
    } else {
      setFavorites([...favorites, country]);
    }
  };

  return (
    <FavContext.Provider value={{ favorites, toggleFav }}>
      {children}
    </FavContext.Provider>
  );
}

export const useFav = () => useContext(FavContext);