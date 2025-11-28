const mongoose = require('mongoose');

const ingredientSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    quantity: { type: Number, required: true },
    unit: { type: String, required: true }, // e.g., 'g', 'ml', 'pcs'
    expiryDate: { type: Date },
    lowThreshold: { type: Number, default: 5 }, // Alert when quantity is below this
}, { timestamps: true });

// Compound index for efficient querying of user's inventory
ingredientSchema.index({ userId: 1, expiryDate: 1 });

module.exports = mongoose.model('Ingredient', ingredientSchema);
