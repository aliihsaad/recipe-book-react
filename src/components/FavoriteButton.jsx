function FavoriteButton({ isFavorite, onToggle }) {
  return (
    <button
      type="button"
      className="favorite-button"
      onClick={onToggle}
    >
      {isFavorite ? "❤️" : "🤍"}
    </button>
  );
}

export default FavoriteButton;
