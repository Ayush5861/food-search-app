import PhotoCard from "./PhotoCard";

const Favorites = ({ favorites, toggleFavorite }) => {
  if (!favorites.length) {
    return (
      <p className="text-center text-gray-500">
        No favorites yet ❤️
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {favorites.map((photo) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          isFavorite={true}
          toggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  );
};

export default Favorites;