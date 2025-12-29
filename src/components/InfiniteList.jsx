import { useRef, useEffect } from "react";
import useFavorites from "../hooks/useFavorites";

// highlighting utility. kept here because it's only relevant to this list layer.
// using dangerouslySetInnerHTML since string replacement returns markup.
function highlightMatch(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${query})`, "ig");
  return text.replace(
    regex,
    `<span class="bg-yellow-200 text-gray-900 font-medium">$1</span>`
  );
}

export default function InfiniteList({ pages, fetchNextPage, hasNextPage, query }) {
  const loader = useRef(null);
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  // setting up intersection observer to continue fetching on scroll
  useEffect(() => {
    if (!loader.current) return;
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasNextPage) fetchNextPage();
    });
    obs.observe(loader.current);
    return () => obs.disconnect();
  }, [fetchNextPage, hasNextPage]);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-lg shadow divide-y divide-gray-100">
        {pages?.map((page, i) => (
          <div key={i}>
            {page.items?.map(item => (
              <div key={item.id} className="px-5 py-4 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-start justify-between">

                  <div
                    className="text-base font-semibold text-gray-900"
                    dangerouslySetInnerHTML={{ __html: highlightMatch(item.title, query) }}
                  />

                  {/* save/saved button */}
                  <button
                    onClick={() => toggleFavorite(item)}
                    className={
                      isFavorite(item.id)
                        ? "text-xs px-2 py-1 rounded border border-gray-300 text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                        : "text-xs px-2 py-1 rounded border border-indigo-300 text-indigo-700 bg-white hover:bg-indigo-50 hover:border-indigo-400 transition-colors"
                    }
                  >
                    {isFavorite(item.id) ? "Unsave" : "save"}
                  </button>
                </div>

                <div className="mt-2 flex items-center gap-3 text-xs text-gray-600">
                  <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-600 font-medium">
                    {item.category}
                  </span>
                  <span className="text-gray-700">{item.score}</span>
                </div>
              </div>


            ))}
          </div>
        ))}
      </div>

      <div
        ref={loader}
        className="py-4 text-center text-sm text-gray-500"
      >
        {hasNextPage ? "Loading more..." : "No more results available"}
      </div>
    </div>
  );

}
