import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton";

function RecipeCard({ recipe, isFavorite, onToggleFavorite }) {
  return (
    <div className="recipe-card">
      <Link to={`/recipes/${recipe.id}`} className="recipe-card-link">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="recipe-card-img"
        />

        <div className="recipe-card-body">
          <h3 className="recipe-card-title">{recipe.title}</h3>

          <p className="recipe-card-meta">
            {recipe.category} . {recipe.difficulty} . ⏱{" "}
            {recipe.prepTime + recipe.cookTime} min
          </p>

          {recipe.vegetarian && (
            <span className="vegetarian-badge">🌿vegetarian</span>
          )}
        </div>
      </Link>

      <FavoriteButton
        isFavorite={isFavorite}
        onToggle={() => onToggleFavorite(recipe.id)}
      />
    </div>
  );
}

export default RecipeCard;
