import RecipeList from "../components/RecipeList";
import CreateRecipeForm from "../components/CreateRecipeForm";

function DashboardPage({ recipes, onDeleteRecipe, onAddRecipe }) {
  return (
    <div className="dashboard">
      <h1>My Recipe Book</h1>
      <p className="subtitle">{recipes.length} recipes saved</p>

      <RecipeList recipes={recipes} onDeleteRecipe={onDeleteRecipe} />

      <hr className="section-divider" />

      <CreateRecipeForm onAddRecipe={onAddRecipe} />
    </div>
  );
}

export default DashboardPage;