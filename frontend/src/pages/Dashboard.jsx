import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../utils/api';
import './Dashboard.css';

const FOOD_IMAGES = {
    breakfast: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600',
    lunch: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600',
    dinner: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600',
    supper: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600',
};

export default function Dashboard() {
    const [activeDay, setActiveDay] = useState('Wednesday');
    const [recipes, setRecipes] = useState([]);
    const [mealPlan, setMealPlan] = useState([]);
    const [favorites, setFavorites] = useState(new Set());

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [recipesRes, mealPlanRes] = await Promise.all([
                api.get('/recipes'),
                api.get('/mealplan')
            ]);
            setRecipes(recipesRes.data);
            setMealPlan(mealPlanRes.data);

            // Extract favorites
            const favs = new Set(recipesRes.data.filter(r => r.isFavorite).map(r => r._id));
            setFavorites(favs);
        } catch (err) {
            console.error(err);
        }
    };

    const toggleFavorite = async (recipeId) => {
        try {
            await api.post(`/recipes/${recipeId}/favorite`);
            setFavorites(prev => {
                const newFavs = new Set(prev);
                if (newFavs.has(recipeId)) {
                    newFavs.delete(recipeId);
                } else {
                    newFavs.add(recipeId);
                }
                return newFavs;
            });
        } catch (err) {
            console.error(err);
        }
    };

    const categories = [
        { name: 'Steak', items: '3 Ingredients', emoji: '🥩' },
        { name: 'Veg Food', items: '6 Ingredients', emoji: '🥗' },
        { name: 'Meal', items: '4 Ingredients', emoji: '🥘' },
        { name: 'Steak Fries', items: '3 Ingredients', emoji: '🍟' },
    ];

    const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Supper'];

    return (
        <Layout>
            <div className="dashboard-container">
                {/* Header */}
                <div className="dashboard-header">
                    <div className="header-title">
                        <div className="breadcrumb">
                            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M9 5l7 7-7 7" />
                            </svg>
                            <span>Home</span>
                        </div>
                        <h1 className="dashboard-title">
                            What are we cooking <span className="highlight">today?</span>
                        </h1>
                    </div>
                    <button className="prepare-btn">
                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        PREPARE
                    </button>
                </div>

                {/* Categories Carousel */}
                <div className="categories-carousel">
                    {categories.map((cat, i) => (
                        <div key={i} className="category-card">
                            <div className="category-icon">{cat.emoji}</div>
                            <h3>{cat.name}</h3>
                            <p>{cat.items}</p>
                        </div>
                    ))}
                </div>

                {/* Meal Plan Header */}
                <div className="meal-plan-header">
                    <h2 className="meal-plan-title">
                        <span className="primary">Personal</span>{' '}
                        <span className="secondary">meal plan</span>
                    </h2>
                    <button className="add-plan-btn">
                        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        ADD PLAN
                    </button>
                </div>

                {/* Week Calendar */}
                <div className="week-calendar">
                    {weekDays.map((day) => (
                        <div
                            key={day}
                            onClick={() => setActiveDay(day)}
                            className={`day-item ${activeDay === day ? 'active' : ''}`}
                        >
                            <span className="day-week">Week 01</span>
                            <span className="day-name">{day.slice(0, 3)}</span>
                        </div>
                    ))}
                </div>

                {/* Meal Cards Grid */}
                <div className="meal-grid">
                    {mealTypes.map((mealType, idx) => {
                        const recipe = recipes[idx];
                        const imageKey = mealType.toLowerCase();
                        const isFav = recipe ? favorites.has(recipe._id) : false;

                        return (
                            <div key={mealType} className="meal-card">
                                <img
                                    src={FOOD_IMAGES[imageKey]}
                                    alt={mealType}
                                    className="meal-image"
                                />
                                <div className="meal-overlay">
                                    <button
                                        className={`meal-favorite ${isFav ? 'active' : ''}`}
                                        onClick={() => recipe && toggleFavorite(recipe._id)}
                                    >
                                        <svg width="20" height="20" fill={isFav ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        </svg>
                                    </button>
                                    <span className="meal-type">{mealType}</span>
                                    <h3 className="meal-title">
                                        {recipe?.title || `${mealType} Recipe`}
                                    </h3>
                                    {recipe && (
                                        <p className="meal-info">
                                            {recipe.calories} cal • {recipe.ingredients?.length || 0} ingredients
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </Layout>
    );
}
