import PhotoCard from "./PhotoCard";

const PhotoGrid = ({ photos, favorites, toggleFavorite }) => {
  if (!photos.length) {
    return (
      <p className="text-center text-gray-500">
        No results found
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {photos.map((photo) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          isFavorite={favorites.some((f) => f.id === photo.id)}
          toggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  );
};

export default PhotoGrid;