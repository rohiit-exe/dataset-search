import { useInfiniteQuery } from "react-query";
import axios from "axios";
import { useEffect } from "react";

export default function useInfiniteSearch(query, category) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [query, category]);

  return useInfiniteQuery(
    ["search", query || "", category || ""],
    async ({ pageParam = 1 }) => {
      const limit = 20;
      const { data } = await axios.get("/data.json");

      // always begining with the full dataset
      let list = data.items;

      // search textual match which checks both title and category
      if (query.trim()) {
        const q = query.toLowerCase();
        list = list.filter(item =>
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }

      // category dropdown filter (only when actually selected)
      if (category.trim()) {
        const c = category.toLowerCase();
        list = list.filter(item =>
          item.category.toLowerCase().includes(c)
        );
      }

      // pagination after filtering
      const start = (pageParam - 1) * limit;
      const items = list.slice(start, start + limit);

      return {
        items,
        nextPage: start + limit < list.length ? pageParam + 1 : undefined
      };
    },
    {
      // always run, because default list should show
      enabled: true,
      getNextPageParam: lastPage => lastPage?.nextPage
    }
  );
}
