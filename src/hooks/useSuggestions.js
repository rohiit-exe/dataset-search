import { useQuery } from "react-query";
import axios from "axios";

export default function useSuggestions(query) {
  return useQuery(["suggestions", query], async () => {
    if (!query) return [];
    const { data } = await axios.get("/data.json");
    
    return data.items
      .filter(item => item.title.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 8); // top 8 suggestions
  });
}
