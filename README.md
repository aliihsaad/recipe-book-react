# Kitchen Book

Kitchen Book is a small React recipe manager built for the Ironhack Web Dev Bootcamp, Module 2.

The app is a single-page application where one user can browse recipes, open recipe details, add new recipes, edit existing ones, and delete recipes that are no longer needed.

## Features

- Dashboard with a list of saved recipes
- Recipe details page with ingredients and instructions
- Create recipe form
- Edit recipe form
- Delete recipe action
- About page
- Not Found page for wrong URLs
- Shared navbar, sidebar, and footer across the app

## Tech Stack

- React
- React Router
- Vite
- JavaScript
- CSS
- JSON starter data

The recipes start from `src/data/recipes.json` and are managed in React state while the app is running. Since this is a frontend practice project, changes reset when the page is refreshed.

## Getting Started

Install the dependencies:

```bash
npm install
```

Run the app locally:

```bash
npm run dev
```

Then open the local URL shown in the terminal, usually:

```bash
http://localhost:5173
```

## Available Scripts

```bash
npm run dev
```

Starts the development server.

```bash
npm run build
```

Creates a production build in the `dist` folder.

```bash
npm run lint
```

Runs ESLint checks.

```bash
npm run preview
```

Previews the production build locally.

## Project Structure

```txt
src/
  assets/
  components/
    CreateRecipeForm.jsx
    FavoriteButton.jsx
    Footer.jsx
    Navbar.jsx
    RecipeCard.jsx
    RecipeList.jsx
    SearchBar.jsx
    Sidebar.jsx
    UpdateRecipeForm.jsx
  data/
    recipes.json
  pages/
    AboutPage.jsx
    DashboardPage.jsx
    CreateRecipePage.jsx
    EditRecipePage.jsx
    NotFoundPage.jsx
    RecipeDetailsPage.jsx
  App.jsx
  App.css
  main.jsx
```

## Learning Goals

This project was built to practice the main React concepts from the Ironhack mini project brief:

- building a single-page app
- rendering data from JSON
- passing props between components
- managing state with `useState`
- using React Router for multiple pages
- creating and updating items through controlled forms
- keeping the layout split into reusable components

## Built By

Ali & Bousla - Ironhack Web Dev Bootcamp, Module 2.
