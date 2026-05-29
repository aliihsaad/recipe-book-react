import { useState } from "react";
import RecipeList from "../components/RecipeList";
import CreateRecipeForm from "../components/CreateRecipeForm";
import SearchBar from "../components/SearchBar";

function DashboardPage({ recipes, onAddRecipe, favoriteRecipeIds, onToggleFavorite }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRecipes = recipes.filter(function(recipe) {
    const searchText = searchTerm.toLowerCase();

    return (
      recipe.title.toLowerCase().includes(searchText) ||
      recipe.category.toLowerCase().includes(searchText) ||
      recipe.difficulty.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="dashboard">
      <h1>My Recipe Book</h1>
      <p className="subtitle">{recipes.length} recipes saved</p>
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <RecipeList
        recipes={filteredRecipes}
        favoriteRecipeIds={favoriteRecipeIds}
        onToggleFavorite={onToggleFavorite}
        emptyMessage={searchTerm ? "No recipes match your search." : "No recipes yet. Add one below! 👇"}
      />

      <hr className="section-divider" />

      <CreateRecipeForm onAddRecipe={onAddRecipe} />
    </div>
  );
}

export default DashboardPage;
