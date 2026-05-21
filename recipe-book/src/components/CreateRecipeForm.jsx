import { useState } from "react";

function CreateRecipeForm({ onAddRecipe }) {

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    prepTime: "",
    cookTime: "",
    servings: "",
    difficulty: "Easy",
    vegetarian: false,
    ingredients: "",
    instructions: "",
    image: "",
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

    const newRecipe = {
      ...formData,
      prepTime: Number(formData.prepTime),
      cookTime: Number(formData.cookTime),
      servings: Number(formData.servings),

      ingredients: formData.ingredients
        .split(",")
        .map(function(ingredient) { return ingredient.trim(); }),
    };

    onAddRecipe(newRecipe);

    setFormData({
      title: "", category: "", prepTime: "", cookTime: "",
      servings: "", difficulty: "Easy", vegetarian: false,
      ingredients: "", instructions: "", image: "",
    });
  }

  return (
    <form onSubmit={handleSubmit} className="recipe-form">
      <h2>Add a New Recipe</h2>


      <label>Title
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          placeholder="e.g. Pasta Carbonara"
        />
      </label>

      <label>Category
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
          placeholder="e.g. Italian, Dessert, Asian"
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
          placeholder="e.g. 400g pasta, 4 eggs, 100g parmesan"
          rows="3"
        />
      </label>

      <label>Instructions
        <textarea
          name="instructions"
          value={formData.instructions}
          onChange={handleChange}
          required
          placeholder="Step by step instructions..."
          rows="5"
        />
      </label>

      <label>Image URL (optional)
        <input
          type="url"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="https://..."
        />
      </label>

      <button type="submit" className="btn-submit">Add Recipe</button>
    </form>
  );
}

export default CreateRecipeForm;