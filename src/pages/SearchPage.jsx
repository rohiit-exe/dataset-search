import { useState } from "react";
import useInfiniteSearch from "../hooks/useInfiniteSearch";
import SearchInput from "../components/SearchInput";
import InfiniteList from "../components/InfiniteList";

export default function SearchPage() {
  // query controls search input. category controls filter dropdown.
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");

  // fetching list pages and infinite scroll handler
  const { data, fetchNextPage, hasNextPage } = useInfiniteSearch(query, category);
  const pages = data?.pages || [];

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">

        {/* page heading, link to navigate to favorites */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
            Mini Search Dashboard
          </h1>

          {/* this takes user to the saved list */}
          <a
            href="/favorites"
            className="text-sm underline text-indigo-600"
          >
            View saved items
          </a>
        </div>

        {/* search and filter controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-center bg-white p-4 rounded-lg shadow">
          <SearchInput value={query} onChange={setQuery} onSelect={t => setQuery(t)} />

          {/* dropdown filter for category */}
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="w-full sm:w-40 px-3 py-2 border border-gray-200 rounded-md bg-gray-100 text-sm text-gray-700 focus:ring-2 focus:ring-indigo-300 outline-none"
          >
            <option value="">All</option>
            <option value="electronics">Electronics</option>
            <option value="home">Home</option>
          </select>
        </div>

        {/* scroll only this section not the header */}
        <div className="overflow-y-auto h-[70vh] rounded-lg">
          <InfiniteList
            pages={pages}
            fetchNextPage={fetchNextPage}
            hasNextPage={hasNextPage}
            query={query}
          />
        </div>
      </div>
    </div>
  );
}
