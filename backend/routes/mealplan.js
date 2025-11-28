const express = require('express');
const router = express.Router();
const MealPlan = require('../models/MealPlan');
const Recipe = require('../models/Recipe');
const Ingredient = require('../models/Ingredient');
const auth = require('../middleware/auth');

// Get weekly meal plan
router.get('/', auth, async (req, res) => {
    try {
        const { start, end } = req.query;
        const query = { userId: req.user._id };
        if (start && end) {
            query.date = { $gte: new Date(start), $lte: new Date(end) };
        }
        const meals = await MealPlan.find(query).populate('recipeId');
        res.json(meals);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add to meal plan
router.post('/', auth, async (req, res) => {
    try {
        const { date, mealType, recipeId } = req.body;
        const mealPlan = new MealPlan({
            userId: req.user._id,
            date,
            mealType,
            recipeId
        });
        const savedMeal = await mealPlan.save();
        res.json(savedMeal);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete from meal plan
router.delete('/:id', auth, async (req, res) => {
    try {
        await MealPlan.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
        res.json({ message: 'Meal plan removed' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Confirm meal (Mark as done and decrement inventory)
router.post('/:id/confirm', auth, async (req, res) => {
    try {
        const meal = await MealPlan.findOne({ _id: req.params.id, userId: req.user._id });
        if (!meal) return res.status(404).json({ message: 'Meal plan not found' });
        if (meal.status === 'done') return res.status(400).json({ message: 'Meal already confirmed' });

        const recipe = await Recipe.findById(meal.recipeId);
        if (!recipe) return res.status(404).json({ message: 'Recipe not found' });

        // Decrement inventory
        // Note: This is a simple implementation. In production, use transactions.
        for (const ing of recipe.ingredients) {
            // Find user ingredient (case-insensitive match)
            const userIng = await Ingredient.findOne({
                userId: req.user._id,
                name: { $regex: new RegExp(`^${ing.name}$`, 'i') }
            });

            if (userIng) {
                userIng.quantity = Math.max(0, userIng.quantity - ing.qty);
                await userIng.save();
            }
        }

        meal.status = 'done';
        await meal.save();

        res.json({ message: 'Meal confirmed and inventory updated', meal });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
