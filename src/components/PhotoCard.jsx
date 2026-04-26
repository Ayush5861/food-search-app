import { FaHeart } from "react-icons/fa6";
const PhotoCard = ({ photo, isFavorite, toggleFavorite }) => {
  return (
    <div className="relative group">
      <img
        src={photo.urls.small}
        alt={photo.alt_description}
        className="w-full h-48 object-cover rounded-lg"
      />

      <button
        onClick={() => toggleFavorite(photo)}
        className={`absolute top-2 right-2 text-xl ${
          isFavorite ? "text-red-500" : "text-white"
        }`}
      >
        <FaHeart />
      </button>
    </div>
  );
};

export default PhotoCard;