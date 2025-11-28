const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');
const Ingredient = require('../models/Ingredient');
const auth = require('../middleware/auth');

// Get all recipes (with optional search)
router.get('/', async (req, res) => {
    try {
        const { q } = req.query;
        let query = {};
        if (q) {
            query = { title: { $regex: q, $options: 'i' } };
        }
        const recipes = await Recipe.find(query);
        res.json(recipes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get single recipe
router.get('/:id', async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
        res.json(recipe);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create recipe
router.post('/', auth, async (req, res) => {
    try {
        const recipe = new Recipe({
            ...req.body,
            userId: req.user._id // Optional: link to user
        });
        const savedRecipe = await recipe.save();
        res.json(savedRecipe);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Smart Suggestion Endpoint
router.get('/suggest/smart', auth, async (req, res) => {
    try {
        const minCoverage = parseFloat(req.query.minCoverage) || 0.5;
        const userIngredients = await Ingredient.find({ userId: req.user._id });
        const availableNames = new Set(userIngredients.map(i => i.name.toLowerCase()));

        const recipes = await Recipe.find({}); // In real app, might limit this

        const scoredRecipes = recipes.map(recipe => {
            const totalIngredients = recipe.ingredients.length;
            if (totalIngredients === 0) return { ...recipe.toObject(), coverage: 0, missing: [] };

            const matching = recipe.ingredients.filter(i => availableNames.has(i.name.toLowerCase()));
            const coverage = matching.length / totalIngredients;

            const missing = recipe.ingredients.filter(i => !availableNames.has(i.name.toLowerCase()));

            return {
                ...recipe.toObject(),
                coverage,
                missing
            };
        });

        // Filter and sort
        const suggestions = scoredRecipes
            .filter(r => r.coverage >= minCoverage)
            .sort((a, b) => b.coverage - a.coverage);

        res.json(suggestions);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
