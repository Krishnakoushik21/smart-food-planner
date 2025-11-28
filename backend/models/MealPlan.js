const mongoose = require('mongoose');

const mealPlanSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, required: true },
    mealType: { type: String, enum: ['breakfast', 'lunch', 'dinner', 'snack'], required: true },
    recipeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Recipe', required: true },
    status: { type: String, enum: ['planned', 'done', 'skipped'], default: 'planned' }
}, { timestamps: true });

module.exports = mongoose.model('MealPlan', mealPlanSchema);
