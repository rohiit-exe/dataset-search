import useFavorites from "../hooks/useFavorites";

export default function FavoritesPage() {
    const { favorites, toggleFavorite } = useFavorites();

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-10">
            <div className="max-w-3xl mx-auto flex flex-col gap-6">

                {/* Header and navigation back to search */}
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
                        Saved Items
                    </h1>

                    <a
                        href="/"
                        className="text-sm font-medium px-3 py-1.5 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-100 transition-colors"
                    >
                        Back to search
                    </a>
                </div>

                {/* Empty state */}
                {favorites.length === 0 && (
                    <div className="text-gray-500 text-sm mt-2">
                        No saved items yet
                    </div>
                )}

                {/* Saved items list */}
                <div className="bg-white rounded-lg shadow divide-y divide-gray-100">
                    {favorites.map(item => (
                        <div
                            key={item.id}
                            className="px-5 py-4 hover:bg-gray-50 transition-colors"
                        >
                            <div className="flex items-start justify-between">
                                <div className="text-base font-semibold text-gray-900">
                                    {item.title}
                                </div>

                                <button
                                    onClick={() => toggleFavorite(item)}
                                    className="text-xs px-2 py-1 rounded border border-red-300 text-red-600 bg-white hover:bg-red-50 hover:border-red-400 transition-colors"
                                >
                                    remove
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

            </div>
        </div>
    );
}
