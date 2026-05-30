import { useParams, useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import UpdateRecipeForm from "../components/UpdateRecipeForm";

function RecipeDetailsPage({ recipes, onDeleteRecipe, onUpdateRecipe }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const recipe = recipes.find(function (r) {
    return String(r.id) === id;
  });

  if (!recipe) {
    return (
      <div>
        <h2>Recipe not found</h2>
        <Link to="/">← Back to Dashboard</Link>
      </div>
    );
  }

  function handleDelete() {
    onDeleteRecipe(recipe.id);
    navigate("/");
  }

  if (isEditing) {
    return (
      <UpdateRecipeForm
        recipe={recipe}
        onUpdate={onUpdateRecipe}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div className="recipe-details">
      <Link to="/" className="back-link">
        ← Back to Dashboard
      </Link>

      <img src={recipe.image} alt={recipe.title} className="details-img" />

      <div className="details-header">
        <h1>{recipe.title}</h1>
        {recipe.vegetarian && (
          <span className="vegetarian-badge">🌿 Vegetarian</span>
        )}
      </div>

      <div className="details-meta">
        <span>📂 {recipe.category}</span>
        <span>⏱ Prep: {recipe.prepTime} min</span>
        <span>🔥 Cook: {recipe.cookTime} min</span>
        <span>🍽️ Serves: {recipe.servings}</span>
        <span>⭐ {recipe.difficulty}</span>
      </div>

      <h2>Ingredients</h2>
      <ul className="ingredients-list">
        {recipe.ingredients.map(function (ingredient, index) {
          return <li key={index}>{ingredient}</li>;
        })}
      </ul>

      <h2>Instructions</h2>
      <p className="instructions">{recipe.instructions}</p>

      <div className="details-actions">
        <button className="btn-edit" onClick={() => setIsEditing(true)}>
          ✏️ Edit Recipe
        </button>
        <button className="btn-delete" onClick={handleDelete}>
          🗑 Delete Recipe
        </button>
      </div>
    </div>
  );
}

export default RecipeDetailsPage;
