import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";

import DashboardPage from "./pages/DashboardPage";
import RecipeDetailsPage from "./pages/RecipeDetailsPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";

import initialRecipes from "./data/recipes.json";

import "./App.css";

function App() {
  const [recipes, setRecipes] = useState(initialRecipes);
  const [favoriteRecipeIds, setFavoriteRecipeIds] = useState([]);

  function handleDeleteRecipe(idToDelete) {
    const updatedRecipes = recipes.filter(function(recipe) {
      return recipe.id !== idToDelete;
    });
    setRecipes(updatedRecipes);
    setFavoriteRecipeIds(favoriteRecipeIds.filter(function(id) {
      return id !== idToDelete;
    }));
  }

  function handleAddRecipe(newRecipeData) {
    const newRecipe = {
      ...newRecipeData,
      id: String(Date.now()),
    };
    setRecipes([...recipes, newRecipe]);
  }

  function handleUpdateRecipe(updatedRecipe) {
    const updatedList = recipes.map(function(recipe) {
      if (recipe.id === updatedRecipe.id) {
        return updatedRecipe;
      } else {
        return recipe;
      }
    });
    setRecipes(updatedList);
  }

  function handleToggleFavorite(recipeId) {
    if (favoriteRecipeIds.includes(recipeId)) {
      setFavoriteRecipeIds(favoriteRecipeIds.filter(function(id) {
        return id !== recipeId;
      }));
    } else {
      setFavoriteRecipeIds([...favoriteRecipeIds, recipeId]);
    }
  }

  return (
    <div className="app-layout">
      <Navbar />
      <div className="main-area">
        <Sidebar />
        <main className="content">
          <Routes>
            <Route
              path="/"
              element={
                <DashboardPage
                  recipes={recipes}
                  onAddRecipe={handleAddRecipe}
                  favoriteRecipeIds={favoriteRecipeIds}
                  onToggleFavorite={handleToggleFavorite}
                />
              }
            />
            <Route
              path="/recipes/:id"
              element={
                <RecipeDetailsPage
                  recipes={recipes}
                  onDeleteRecipe={handleDeleteRecipe}
                  onUpdateRecipe={handleUpdateRecipe}
                />
              }
            />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default App;
