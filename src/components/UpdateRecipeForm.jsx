import { useState } from "react";

function UpdateRecipeForm({ recipe, onUpdate, onCancel }) {

  const [formData, setFormData] = useState({
    title: recipe.title,
    category: recipe.category,
    prepTime: recipe.prepTime,
    cookTime: recipe.cookTime,
    servings: recipe.servings,
    difficulty: recipe.difficulty,
    vegetarian: recipe.vegetarian,
    ingredients: recipe.ingredients.join(", "),
    instructions: recipe.instructions,
    image: recipe.image,
  });

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const updatedRecipe = {
      ...formData,
      id: recipe.id,
      prepTime: Number(formData.prepTime),
      cookTime: Number(formData.cookTime),
      servings: Number(formData.servings),
      ingredients: formData.ingredients
        .split(",")
        .map(function(ingredient) { return ingredient.trim(); }),
    };

    onUpdate(updatedRecipe);
    onCancel();
  }

  return (
    <form onSubmit={handleSubmit} className="recipe-form">
      <h2>Edit Recipe</h2>

      <label>Title
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </label>

      <label>Category
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        />
      </label>

      <label>Prep Time (minutes)
        <input
          type="number"
          name="prepTime"
          value={formData.prepTime}
          onChange={handleChange}
          required
          min="0"
        />
      </label>

      <label>Cook Time (minutes)
        <input
          type="number"
          name="cookTime"
          value={formData.cookTime}
          onChange={handleChange}
          required
          min="0"
        />
      </label>

      <label>Servings
        <input
          type="number"
          name="servings"
          value={formData.servings}
          onChange={handleChange}
          required
          min="1"
        />
      </label>

      <label>Difficulty
        <select name="difficulty" value={formData.difficulty} onChange={handleChange}>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </label>

      <label className="checkbox-label">
        <input
          type="checkbox"
          name="vegetarian"
          checked={formData.vegetarian}
          onChange={handleChange}
        />
        Vegetarian
      </label>

      <label>Ingredients (comma-separated)
        <textarea
          name="ingredients"
          value={formData.ingredients}
          onChange={handleChange}
          required
          rows="3"
        />
      </label>

      <label>Instructions
        <textarea
          name="instructions"
          value={formData.instructions}
          onChange={handleChange}
          required
          rows="5"
        />
      </label>

      <label>Image URL
        <input
          type="url"
          name="image"
          value={formData.image}
          onChange={handleChange}
        />
      </label>

      <div className="form-buttons">
        <button type="submit" className="btn-submit">💾 Save Changes</button>
        <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

export default UpdateRecipeForm;