const API_BASE = import.meta.env.PROD ? "http://192.168.1.92:3031" : "";
const API_PATH = "/recipe2-api/recipebyingredient/by-ingredients-categories-title";

export const fetchRecipes = async ({ includeIngredients, excludeIngredients, title, page = 1, limit = 10 }) => {
  if (!includeIngredients || includeIngredients.trim() === '') {
    return { recipes: [], total: 0 };
  }

  const params = new URLSearchParams({
    includeIngredients: includeIngredients.trim(),
    ingredientRelation: 'and',
    page: page.toString(),
    limit: limit.toString()
  });

  if (excludeIngredients && excludeIngredients.trim() !== '') {
    params.append('excludeIngredients', excludeIngredients.trim());
  }

  if (title && title.trim() !== '') {
    params.append('title', title.trim());
  }

  const url = `${API_BASE}${API_PATH}?${params.toString()}`;
  console.log('Fetching recipes with params:', params.toString());

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error Response:', errorText);
      throw new Error(`API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log('API Response:', data);
    return data;
  } catch (error) {
    console.error('Fetch error for recipes:', error);
    if (error.message.includes('Failed to fetch')) {
      throw new Error('Network error: Cannot connect to API. Check if the server is running and accessible.');
    }
    throw error;
  }
};

export const extractRecipes = (data) => {
  if (!data) return [];
  if (Array.isArray(data)) return data;
  if (data.data && Array.isArray(data.data)) return data.data;
  if (Array.isArray(data.results)) return data.results;
  if (Array.isArray(data.items)) return data.items;
  return [data];
};

export const fetchRecipeById = async (recipeId) => {
  try {
    const url = `${API_BASE}/recipe2-api/search-recipe/${recipeId}`;
    
    console.log('Fetching recipe details from:', url);
    
    const response = await fetch(url, {
      method: 'GET',
      headers: { 
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error Response:', errorText);
      throw new Error(`API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log('Recipe details:', data);
    return data;
  } catch (error) {
    console.error('Fetch error for recipe', recipeId, ':', error);
    if (error.message.includes('Failed to fetch')) {
      throw new Error('Network error: Cannot connect to API. Check if the server is running and accessible.');
    }
    throw error;
  }
};

// Fetch recipe instructions by ID
export const fetchRecipeInstructions = async (recipeId) => {
  try {
    const url = `${API_BASE}/recipe2-api/instructions/${recipeId}`;
    
    console.log('Fetching recipe instructions from:', url);
    
    const response = await fetch(url, {
      method: 'GET',
      headers: { 
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error Response:', errorText);
      throw new Error(`API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log('Recipe instructions:', data);
    return data;
  } catch (error) {
    console.error('Fetch error for instructions', recipeId, ':', error);
    if (error.message.includes('Failed to fetch')) {
      throw new Error('Network error: Cannot connect to API. Check if the server is running and accessible.');
    }
    throw error;
  }
};
