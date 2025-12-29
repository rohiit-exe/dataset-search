import { useState, useEffect } from "react";

// basic localStorage driven favorites handler
export default function useFavorites() {
  const [favorites, setFavorites] = useState([]);

  // load once on mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(saved);
  }, []);

  // persist whenever it changes
  const save = (items) => {
    setFavorites(items);
    localStorage.setItem("favorites", JSON.stringify(items));
  };

  // toggle add/remove
  const toggleFavorite = (item) => {
    const exists = favorites.find(f => f.id === item.id);
    if (exists) {
      const updated = favorites.filter(f => f.id !== item.id);
      save(updated);
    } else {
      const updated = [...favorites, item];
      save(updated);
    }
  };

  // check if single item is favorited
  const isFavorite = (id) => favorites.some(f => f.id === id);

  return { favorites, toggleFavorite, isFavorite };
}
