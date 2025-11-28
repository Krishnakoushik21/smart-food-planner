import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../utils/api';
import './Recipes.css';

const RECIPE_IMAGES = [
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600',
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600',
    'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600',
    'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600',
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600',
    'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600',
];

export default function Recipes() {
    const [recipes, setRecipes] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        calories: '',
        ingredients: '',
        steps: '',
        tags: ''
    });

    useEffect(() => {
        fetchRecipes();
    }, []);

    const fetchRecipes = async () => {
        try {
            const res = await api.get('/recipes');
            setRecipes(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const ingredientsArray = formData.ingredients.split(',').map(i => ({
                name: i.trim(),
                quantity: 100,
                unit: 'g'
            }));

            const stepsArray = formData.steps.split('\n').filter(s => s.trim());
            const tagsArray = formData.tags.split(',').map(t => t.trim());

            await api.post('/recipes', {
                title: formData.title,
                calories: parseInt(formData.calories),
                macros: { protein: 20, carbs: 30, fat: 10 },
                ingredients: ingredientsArray,
                steps: stepsArray,
                tags: tagsArray
            });

            setFormData({ title: '', calories: '', ingredients: '', steps: '', tags: '' });
            setIsModalOpen(false);
            fetchRecipes();
        } catch (err) {
            console.error(err);
        }
    };

    const filteredRecipes = recipes.filter(r =>
        r.title?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <Layout>
            <div className="recipes-container">
                <div className="recipes-header">
                    <h1 className="recipes-title">Recipes</h1>
                    <div className="search-bar">
                        <input
                            type="text"
                            placeholder="Search recipes..."
                            className="search-input"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <button onClick={() => setIsModalOpen(true)} className="add-recipe-btn">
                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Recipe
                    </button>
                </div>

                <div className="recipes-grid">
                    {filteredRecipes.map((recipe, idx) => (
                        <div key={recipe._id} className="recipe-card">
                            <div className="recipe-image-container">
                                <img
                                    src={RECIPE_IMAGES[idx % RECIPE_IMAGES.length]}
                                    alt={recipe.title}
                                    className="recipe-image"
                                />
                                <div className="recipe-overlay">{recipe.calories} cal</div>
                            </div>
                            <div className="recipe-content">
                                <h3>{recipe.title}</h3>
                                <div className="recipe-meta">
                                    <span>🔥 {recipe.calories} cal</span>
                                    <span>🥘 {recipe.ingredients?.length || 0} ingredients</span>
                                </div>
                                <div className="recipe-ingredients">
                                    {recipe.ingredients?.slice(0, 3).map((ing, i) => ing.name).join(', ')}
                                    {recipe.ingredients?.length > 3 && '...'}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Add Recipe Modal */}
                {isModalOpen && (
                    <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <h2>Add New Recipe</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label>Recipe Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="form-input"
                                        placeholder="e.g., Chicken Curry"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Calories</label>
                                    <input
                                        type="number"
                                        required
                                        className="form-input"
                                        placeholder="e.g., 450"
                                        value={formData.calories}
                                        onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Ingredients (comma separated)</label>
                                    <input
                                        type="text"
                                        required
                                        className="form-input"
                                        placeholder="e.g., Chicken, Rice, Tomatoes"
                                        value={formData.ingredients}
                                        onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Steps (one per line)</label>
                                    <textarea
                                        required
                                        className="form-input"
                                        rows="4"
                                        placeholder="Step 1: Prepare ingredients&#10;Step 2: Cook..."
                                        value={formData.steps}
                                        onChange={(e) => setFormData({ ...formData, steps: e.target.value })}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Tags (comma separated)</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="e.g., dinner, healthy"
                                        value={formData.tags}
                                        onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                    />
                                </div>

                                <div className="modal-actions">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="btn-cancel"
                                    >
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn-save">
                                        Add Recipe
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}
