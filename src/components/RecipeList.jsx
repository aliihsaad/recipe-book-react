import RecipeCard from "./RecipeCard";

function RecipeList({ recipes, favoriteRecipeIds, onToggleFavorite, emptyMessage }) {
    if (recipes.length === 0) {
        return <p className="empty-message">{emptyMessage}</p>;
    }

    return (
        <div className="recipe-list">
            {recipes.map(function(recipe) {
                return (
                    <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    isFavorite={favoriteRecipeIds.includes(recipe.id)}
                    onToggleFavorite={onToggleFavorite} />
                );
            })}
        </div>
    );
}

export default RecipeList;
