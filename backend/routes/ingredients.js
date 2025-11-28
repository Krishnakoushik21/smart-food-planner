const express = require('express');
const router = express.Router();
const Ingredient = require('../models/Ingredient');
const auth = require('../middleware/auth');

// Get all ingredients for user
router.get('/', auth, async (req, res) => {
    try {
        const ingredients = await Ingredient.find({ userId: req.user._id }).sort({ expiryDate: 1 });
        res.json(ingredients);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add ingredient
router.post('/', auth, async (req, res) => {
    try {
        const { name, quantity, unit, expiryDate, lowThreshold } = req.body;
        const ingredient = new Ingredient({
            userId: req.user._id,
            name,
            quantity,
            unit,
            expiryDate,
            lowThreshold
        });
        const savedIngredient = await ingredient.save();
        res.json(savedIngredient);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Update ingredient
router.put('/:id', auth, async (req, res) => {
    try {
        const ingredient = await Ingredient.findOneAndUpdate(
            { _id: req.params.id, userId: req.user._id },
            req.body,
            { new: true }
        );
        if (!ingredient) return res.status(404).json({ message: 'Ingredient not found' });
        res.json(ingredient);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete ingredient
router.delete('/:id', auth, async (req, res) => {
    try {
        const ingredient = await Ingredient.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
        if (!ingredient) return res.status(404).json({ message: 'Ingredient not found' });
        res.json({ message: 'Ingredient deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
