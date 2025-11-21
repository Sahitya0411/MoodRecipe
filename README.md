<h1 align="center">MoodRecipe</h1>

<p align="center">
  A mood-aware recipe assistant that connects how you feel with research-backed ingredients and recipes.
</p>

---

## Overview

MoodRecipe is a web application that starts from the question **"how am I feeling?"** instead of **"what's in my fridge?"**. 

The app:

- **Maps moods to ingredients** using a curated, research-backed mood–ingredient dataset.
- **Suggests recipes** that include those ingredients via a recipe API powered by data from computational gastronomy (including RecipeDB).
- **Surfaces explanations and links to research** so users can see why a particular ingredient may support a given mood.

The goal is not to "cure" emotions with food, but to make it easier to choose meals that support mental and physical well-being.

## Key Features

- **Mood-based discovery** – Select how you feel and explore ingredients associated with that mood.
- **Ingredient selection** – Choose one or more suggested ingredients to refine the search.
- **Recipe search** – Fetch recipes from a backend API using selected ingredients, with pagination and loading states.
- **Recipe detail view** – View detailed information and instructions for a selected recipe.
- **Research-backed table** – Browse a generated table of moods, ingredients, research links, and explanations.
- **Light/Dark theme** – Toggle between themes via a global theme context.
- **Intro animation** – A short splash animation shown before the home page loads.

## Tech Stack

- **Frontend:** React + Vite
- **Routing:** React Router
- **Styling:** Tailwind CSS + custom CSS
- **State & hooks:** React hooks (`useState`, `useEffect`, `useCallback`, `useMemo`)
- **Backend/API:** Custom recipe API (configured via environment variable)
- **Data:** Mood–ingredient mapping derived from research and computational gastronomy datasets (including RecipeDB)

## Getting Started

### Prerequisites

- Node.js (LTS version recommended)
- npm or yarn

### Installation

```bash
git clone <this-repo-url>
cd FlavorMood
npm install
```

### Environment Variables

Create a `.env` file in the project root and define:

```bash
VITE_API_BASE=<base-url-of-your-recipe-api>
```

Example:

```bash
VITE_API_BASE=http://localhost:5000
```

This value is used in `src/services/api.js` to build endpoints such as:

- `VITE_API_BASE/recipe2-api/recipebyingredient/by-ingredients-categories-title`
- `VITE_API_BASE/recipe2-api/search-recipe/:id`
- `VITE_API_BASE/recipe2-api/instructions/:id`

Ensure your backend exposes these routes or adjust the paths accordingly.

### Running the App

```bash
npm run dev
```

Then open the printed local URL in your browser (typically `http://localhost:5173`).

### Building for Production

```bash
npm run build
npm run preview
```

## Project Structure (high level)

```text
src/
  main.jsx          # App entry, React Router + Theme provider
  App.jsx           # Main app shell, routes, splash screen, layout
  components/       # UI components (Header, Hero, MoodSelector, etc.)
  pages/            # Route pages (RecipeDetail, About)
  context/          # Theme context
  services/         # API client functions
  lib/              # Supabase client and related utilities
public/
  animation.mp4     # Intro splash animation
  MoodRecipe.csv    # Research-backed mood–ingredient mapping
  images            # Team photos and assets
```

## Computational Gastronomy Background

MoodRecipe builds on ideas from **computational gastronomy** by:

- Using structured recipe and ingredient data (via RecipeDB and related resources).
- Curating a dataset that links moods to ingredients, along with references to scientific literature and trusted resources.
- Applying this structured knowledge to drive ingredient and recipe recommendations in the app.

## Team

- **Dr. Ganesh Bagler** – Professor, Computational Gastronomy. Faculty mentor guiding the project and providing access to RecipeDB, the core dataset powering MoodRecipe.
- **Sahitya Sharma** – Application developer. Designs and develops the MoodRecipe web application, translating research-backed data into an intuitive user experience.
- **Tripti Kashyap** – Research lead for mood & ingredients. Collects and organizes scientific evidence linking moods with supportive ingredients, forming the foundation of MoodRecipe recommendations.

## License

This project is for academic / research and demonstration purposes. Please check with the authors before using it in production or commercial settings.

