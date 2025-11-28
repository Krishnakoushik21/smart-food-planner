const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Enhanced Mock Data Store
const mockDb = {
  user: { _id: 'mock-user-id', name: 'Krishna', email: 'krishna@foodplanner.com' },
  ingredients: [
    { _id: '1', userId: 'mock-user-id', name: 'Eggs', quantity: 12, unit: 'pcs', expiryDate: new Date(Date.now() + 86400000 * 5), lowThreshold: 5 },
    { _id: '2', userId: 'mock-user-id', name: 'Milk', quantity: 2, unit: 'L', expiryDate: new Date(Date.now() + 86400000 * 3), lowThreshold: 1 },
    { _id: '3', userId: 'mock-user-id', name: 'Chicken Breast', quantity: 800, unit: 'g', expiryDate: new Date(Date.now() + 86400000 * 2), lowThreshold: 200 },
    { _id: '4', userId: 'mock-user-id', name: 'Tomatoes', quantity: 10, unit: 'pcs', expiryDate: new Date(Date.now() + 86400000 * 4), lowThreshold: 3 },
    { _id: '5', userId: 'mock-user-id', name: 'Rice', quantity: 2000, unit: 'g', expiryDate: new Date(Date.now() + 86400000 * 60), lowThreshold: 500 },
    { _id: '6', userId: 'mock-user-id', name: 'Pasta', quantity: 500, unit: 'g', expiryDate: new Date(Date.now() + 86400000 * 30), lowThreshold: 200 },
    { _id: '7', userId: 'mock-user-id', name: 'Cheese', quantity: 200, unit: 'g', expiryDate: new Date(Date.now() + 86400000 * 7), lowThreshold: 100 },
    { _id: '8', userId: 'mock-user-id', name: 'Spinach', quantity: 300, unit: 'g', expiryDate: new Date(Date.now() + 86400000 * 1), lowThreshold: 100 },
    { _id: '9', userId: 'mock-user-id', name: 'Olive Oil', quantity: 500, unit: 'ml', expiryDate: new Date(Date.now() + 86400000 * 90), lowThreshold: 100 },
    { _id: '10', userId: 'mock-user-id', name: 'Garlic', quantity: 15, unit: 'cloves', expiryDate: new Date(Date.now() + 86400000 * 10), lowThreshold: 5 },
  ],
  recipes: [
    { _id: '1', title: 'Grilled Chicken Salad', calories: 350, macros: { protein: 45, carbs: 15, fat: 12 }, ingredients: [{ name: 'Chicken Breast', quantity: 200, unit: 'g' }, { name: 'Tomatoes', quantity: 2, unit: 'pcs' }], steps: ['Grill chicken', 'Chop vegetables'], tags: ['lunch', 'healthy'], isFavorite: false },
    { _id: '2', title: 'Scrambled Eggs & Toast', calories: 280, macros: { protein: 18, carbs: 25, fat: 14 }, ingredients: [{ name: 'Eggs', quantity: 3, unit: 'pcs' }, { name: 'Milk', quantity: 50, unit: 'ml' }], steps: ['Beat eggs', 'Cook in pan'], tags: ['breakfast'], isFavorite: true },
    { _id: '3', title: 'Tomato Pasta', calories: 420, macros: { protein: 12, carbs: 65, fat: 10 }, ingredients: [{ name: 'Pasta', quantity: 200, unit: 'g' }, { name: 'Tomatoes', quantity: 4, unit: 'pcs' }], steps: ['Boil pasta', 'Make sauce'], tags: ['dinner'], isFavorite: false },
    { _id: '4', title: 'Chicken Fried Rice', calories: 480, macros: { protein: 35, carbs: 55, fat: 15 }, ingredients: [{ name: 'Rice', quantity: 200, unit: 'g' }, { name: 'Chicken Breast', quantity: 150, unit: 'g' }], steps: ['Cook rice', 'Fry chicken'], tags: ['dinner'], isFavorite: true },
    { _id: '5', title: 'Cheese Omelette', calories: 320, macros: { protein: 22, carbs: 5, fat: 24 }, ingredients: [{ name: 'Eggs', quantity: 3, unit: 'pcs' }, { name: 'Cheese', quantity: 50, unit: 'g' }], steps: ['Beat eggs', 'Add cheese'], tags: ['breakfast'], isFavorite: false },
    { _id: '6', title: 'Spinach Salad', calories: 180, macros: { protein: 8, carbs: 12, fat: 10 }, ingredients: [{ name: 'Spinach', quantity: 200, unit: 'g' }, { name: 'Tomatoes', quantity: 2, unit: 'pcs' }], steps: ['Wash spinach', 'Chop tomatoes'], tags: ['lunch'], isFavorite: false },
    { _id: '7', title: 'Garlic Butter Pasta', calories: 520, macros: { protein: 15, carbs: 70, fat: 18 }, ingredients: [{ name: 'Pasta', quantity: 250, unit: 'g' }, { name: 'Garlic', quantity: 5, unit: 'cloves' }], steps: ['Boil pasta', 'Make garlic butter'], tags: ['dinner'], isFavorite: true },
    { _id: '8', title: 'Chicken Stir Fry', calories: 390, macros: { protein: 40, carbs: 25, fat: 14 }, ingredients: [{ name: 'Chicken Breast', quantity: 250, unit: 'g' }, { name: 'Spinach', quantity: 100, unit: 'g' }], steps: ['Cut chicken', 'Stir fry'], tags: ['lunch'], isFavorite: false },
  ],
  mealPlan: [
    { _id: 'mp1', userId: 'mock-user-id', date: new Date(), mealType: 'breakfast', recipeId: '2', status: 'planned' },
    { _id: 'mp2', userId: 'mock-user-id', date: new Date(), mealType: 'lunch', recipeId: '1', status: 'planned' },
    { _id: 'mp3', userId: 'mock-user-id', date: new Date(), mealType: 'dinner', recipeId: '4', status: 'planned' },
  ],
  favorites: ['2', '4', '7']
};

let isMockMode = false;

async function startServer() {
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/smartfood';
  const PORT = process.env.PORT || 5000;

  try {
    console.log('Attempting to connect to MongoDB...');
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 3000 });
    console.log('✅ MongoDB connected successfully');
    isMockMode = false;
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    console.log('⚠️  SWITCHING TO MOCK MODE (In-Memory Data) - App will run without database');
    isMockMode = true;
  }

  if (isMockMode) {
    setupMockRoutes();
  } else {
    setupRealRoutes();
  }

  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📊 Mode: ${isMockMode ? 'MOCK (No Database)' : 'PRODUCTION (Database Connected)'}`);
  });
}

function setupMockRoutes() {
  // Mock Auth
  app.post('/api/auth/login', (req, res) => res.json({ token: 'mock-jwt-token', user: mockDb.user }));
  app.post('/api/auth/signup', (req, res) => res.json({ token: 'mock-jwt-token', user: { ...mockDb.user, ...req.body } }));

  // Mock Ingredients
  app.get('/api/ingredients', (req, res) => res.json(mockDb.ingredients));
  app.post('/api/ingredients', (req, res) => {
    const newItem = { _id: Date.now().toString(), userId: 'mock-user-id', ...req.body };
    mockDb.ingredients.push(newItem);
    res.json(newItem);
  });
  app.put('/api/ingredients/:id', (req, res) => {
    const idx = mockDb.ingredients.findIndex(i => i._id === req.params.id);
    if (idx >= 0) {
      mockDb.ingredients[idx] = { ...mockDb.ingredients[idx], ...req.body };
      res.json(mockDb.ingredients[idx]);
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  });
  app.delete('/api/ingredients/:id', (req, res) => {
    mockDb.ingredients = mockDb.ingredients.filter(i => i._id !== req.params.id);
    res.json({ message: 'Deleted' });
  });

  // Mock Recipes
  app.get('/api/recipes', (req, res) => {
    const recipesWithFav = mockDb.recipes.map(r => ({ ...r, isFavorite: mockDb.favorites.includes(r._id) }));
    res.json(recipesWithFav);
  });
  app.get('/api/recipes/:id', (req, res) => {
    const recipe = mockDb.recipes.find(r => r._id === req.params.id);
    if (recipe) {
      res.json({ ...recipe, isFavorite: mockDb.favorites.includes(recipe._id) });
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  });
  app.post('/api/recipes', (req, res) => {
    const newRecipe = { _id: Date.now().toString(), ...req.body, isFavorite: false };
    mockDb.recipes.push(newRecipe);
    res.json(newRecipe);
  });
  app.post('/api/recipes/:id/favorite', (req, res) => {
    const recipeId = req.params.id;
    if (mockDb.favorites.includes(recipeId)) {
      mockDb.favorites = mockDb.favorites.filter(id => id !== recipeId);
    } else {
      mockDb.favorites.push(recipeId);
    }
    const recipe = mockDb.recipes.find(r => r._id === recipeId);
    res.json({ ...recipe, isFavorite: mockDb.favorites.includes(recipeId) });
  });
  app.get('/api/recipes/suggest/smart', (req, res) => {
    const suggestions = mockDb.recipes.map(r => ({ ...r, coverage: Math.floor(Math.random() * 40) + 60, isFavorite: mockDb.favorites.includes(r._id) }));
    res.json(suggestions);
  });

  // Mock Meal Plan
  app.get('/api/mealplan', (req, res) => {
    const planWithRecipes = mockDb.mealPlan.map(mp => {
      const recipe = mockDb.recipes.find(r => r._id === mp.recipeId);
      return { ...mp, recipe };
    });
    res.json(planWithRecipes);
  });
  app.post('/api/mealplan', (req, res) => {
    const newMeal = { _id: Date.now().toString(), userId: 'mock-user-id', ...req.body, status: 'planned' };
    mockDb.mealPlan.push(newMeal);
    const recipe = mockDb.recipes.find(r => r._id === newMeal.recipeId);
    res.json({ ...newMeal, recipe });
  });
  app.delete('/api/mealplan/:id', (req, res) => {
    mockDb.mealPlan = mockDb.mealPlan.filter(m => m._id !== req.params.id);
    res.json({ message: 'Deleted' });
  });
  app.post('/api/mealplan/:id/confirm', (req, res) => {
    const meal = mockDb.mealPlan.find(m => m._id === req.params.id);
    if (meal) meal.status = 'done';
    res.json(meal || {});
  });
}

function setupRealRoutes() {
  app.use('/api/auth', require('./routes/auth'));
  app.use('/api/ingredients', require('./routes/ingredients'));
  app.use('/api/recipes', require('./routes/recipes'));
  app.use('/api/mealplan', require('./routes/mealplan'));
}

startServer().catch(err => {
  console.error('Fatal error starting server:', err);
  process.exit(1);
});
