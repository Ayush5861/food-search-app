import { useState } from "react";
import SearchBar from "./components/SearchBar";
import PhotoGrid from "./components/PhotoGrid";
import Favorites from "./components/Favorites";
import Tabs from "./components/Tabs";
import  useUnsplash  from "./hooks/useUnsplash";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { WiDaySunny } from "react-icons/wi";
import { MdOutlineModeNight } from "react-icons/md";

function App() {
  const { photos, loading, error, searchPhotos, nextPage , prevPage , page, query} = useUnsplash();
  const [favorites, setFavorites] = useLocalStorage("favorites", []);
  const [activeTab, setActiveTab] = useState("search");
const [mode , setMode] = useState("light");
  const toggleFavorite = (photo) => {
    setFavorites((prev) => {
      const exists = prev.find((p) => p.id === photo.id);
      return exists
        ? prev.filter((p) => p.id !== photo.id)
        : [...prev, photo];
    });
  };

const toggleMode = () => {
  setMode((prev) => (prev === "light" ? "dark" : "light"));
};

  return (
    <div className={`min-h-screen ${mode==="dark"?"bg-gray-900":"bg-gray-100"}`}>
      
      {/* Header */}
      <div className={`${mode === "dark" ? "bg-gray-900 text-white" : "bg-gray-100 text-black"} shadow-md py-4 px-6 flex justify-between items-center`}>
        <h1 className={`text-2xl font-bold ${mode==="dark"?"text-white": "text-gray-800"} `}>
          Photo Search
        </h1>
       {mode === "light" ? (
        <>
        <div className="flex justify-center items-center mt-0.5">
         <WiDaySunny className="mr-3 text-[28px] cursor-pointer" onClick={toggleMode}  />
          <p className="text-[15px] hidden md:block">Enable Dark Mode</p>
          </div>
         </>
  ) : (
    <>
    <div className="flex justify-center items-center mt-0.5">
    <MdOutlineModeNight className="mr-3 text-[22px] cursor-pointer"onClick={toggleMode} />
       <p className="text-[15px] hidden md:block">Enable Light Mode</p>
       </div>
      </>
  )}
      </div>


      <div className="max-w-6xl mx-auto p-4 ">
        
        {/* Tabs */}
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
        
        {/* SEARCH TAB */}
        {activeTab === "search" && (
          <>
            <SearchBar onSearch={searchPhotos} mode={mode} />
            {loading && (
              <p className="text-center mt-4 text-blue-500">
                Loading...
              </p>
            )}
              
            {error && (
              <p className="text-center mt-4 text-red-500">
                {error}
              </p>
            )}
             
            <PhotoGrid
              photos={photos}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          </>
        )}
        {photos.length!=0 && activeTab === "search" &&
        <>
         <div className="flex justify-between items-center mt-5">
          <button onClick={prevPage} disabled={page===1} className={`${page===1?"bg-gray-300":"bg-blue-400"} w-[100px] h-[35px] border rounded-md hover:cursor-pointer`}>Prev</button>
           <button onClick={nextPage} className="bg-blue-400 w-[100px] h-[35px] border rounded-md hover:cursor-pointer">Next</button>
        </div>
        </>
        }
        {/* FAVORITES TAB */}
        {activeTab === "favorites" && (
          <Favorites
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </div>
    </div>
  );
}

export default App;