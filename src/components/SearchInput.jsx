import useDebounce from "../hooks/useDebounce";
import useSuggestions from "../hooks/useSuggestions";

export default function SearchInput({ value, onChange, onSelect }) {
  // waiting for user to finish typing before hitting suggestions
  const debounced = useDebounce(value, 300);

  // suggestions only update based on debounced value
  const { data: suggestions = [] } = useSuggestions(debounced);

  return (
    <div className="relative w-full">
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Search products"
        className="w-full px-4 py-2 border border-gray-200 rounded-md bg-gray-50 shadow-sm placeholder-gray-400 text-sm focus:ring-2 focus:ring-indigo-400 focus:bg-white focus:border-indigo-400 outline-none"
      />

      {/* suggestion dropdown */}
      {suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-md shadow-lg z-10 overflow-hidden">
          {suggestions.map(s => (
            <div
              key={s.id}
              onClick={() => onSelect(s.title)}
              className="px-4 py-2 hover:bg-indigo-50 cursor-pointer text-sm text-gray-700"
            >
              {s.title}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
