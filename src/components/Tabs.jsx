const Tabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className="flex gap-4 mb-6">
      <button
        onClick={() => setActiveTab("search")}
        className={`px-4 py-2 rounded-lg ${
          activeTab === "search"
            ? "bg-blue-500 text-white"
            : "bg-gray-200"
        }`}
      >
        Search
      </button>

      <button
        onClick={() => setActiveTab("favorites")}
        className={`px-4 py-2 rounded-lg ${
          activeTab === "favorites"
            ? "bg-blue-500 text-white"
            : "bg-gray-200"
        }`}
      >
        Favorites
      </button>
    </div>
  );
};

export default Tabs;