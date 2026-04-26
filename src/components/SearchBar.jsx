import { useState } from "react";

const SearchBar = ({ onSearch , mode }) => {
  const [query, setQuery] = useState("");

  const handleChange = (e) =>{
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-2 mb-6"
    >
      <input
        type="text"
        placeholder="Search photos..."
        value={query}
        onChange={handleChange}
        className={`flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400
           ${
      mode === "dark"
        ? "bg-gray-800 text-white placeholder-gray-400 border-gray-600"
        : "bg-white text-black border-gray-300"
    }
        `}
      />

      <button
        type="submit"
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;