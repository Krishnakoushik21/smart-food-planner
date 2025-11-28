const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional: if null, it's a global recipe
    title: { type: String, required: true },
    ingredients: [{
        name: { type: String, required: true },
        qty: { type: Number, required: true },
        unit: { type: String, required: true }
    }],
    calories: { type: Number },
    macros: {
        protein: { type: Number },
        carbs: { type: Number },
        fat: { type: Number }
    },
    steps: [{ type: String }],
    tags: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('Recipe', recipeSchema);
