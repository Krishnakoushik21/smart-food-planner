import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../utils/api';
import './MealPlanner.css';

const MEAL_TIMES = {
    breakfast: '8:00 AM',
    lunch: '12:30 PM',
    dinner: '7:00 PM',
    supper: '9:30 PM'
};

const MEAL_ICONS = {
    breakfast: '🍳',
    lunch: '🍕',
    dinner: '🍗',
    supper: '🥗'
};

const FOOD_IMAGES = [
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
    'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400',
];

export default function MealPlanner() {
    const [selectedDay, setSelectedDay] = useState('Monday');
    const [mealPlan, setMealPlan] = useState([]);
    const [suggestions, setSuggestions] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [planRes, suggestRes] = await Promise.all([
                api.get('/mealplan'),
                api.get('/recipes/suggest/smart')
            ]);
            setMealPlan(planRes.data);
            setSuggestions(suggestRes.data.slice(0, 4));
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteMeal = async (id) => {
        try {
            await api.delete(`/mealplan/${id}`);
            fetchData();
        } catch (err) {
            console.error(err);
        }
    };

    const handleConfirmMeal = async (id) => {
        try {
            await api.post(`/mealplan/${id}/confirm`);
            fetchData();
        } catch (err) {
            console.error(err);
        }
    };

    const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const mealTypes = ['breakfast', 'lunch', 'dinner', 'supper'];

    const getMealForSlot = (mealType) => {
        return mealPlan.find(m => m.mealType === mealType);
    };

    return (
        <Layout>
            <div className="planner-container">
                <div className="planner-header">
                    <h1 className="planner-title">Weekly Meal Planner</h1>
                </div>

                {/* Week Navigation */}
                <div className="week-nav">
                    {weekDays.map((day, idx) => (
                        <button
                            key={day}
                            onClick={() => setSelectedDay(day)}
                            className={`week-day-btn ${selectedDay === day ? 'active' : ''}`}
                        >
                            <span className="day-name">{day.slice(0, 3)}</span>
                            <span className="day-date">{28 + idx}</span>
                        </button>
                    ))}
                </div>

                {/* Meals Grid */}
                <div className="meals-grid">
                    {mealTypes.map((mealType, idx) => {
                        const meal = getMealForSlot(mealType);

                        return (
                            <div key={mealType} className="meal-slot">
                                <div className="meal-slot-header">
                                    <span className="meal-type-label">{mealType}</span>
                                    <span className="meal-time">{MEAL_TIMES[mealType]}</span>
                                </div>

                                {meal && meal.recipe ? (
                                    <div className="meal-card-content">
                                        <img
                                            src={FOOD_IMAGES[idx % FOOD_IMAGES.length]}
                                            alt={meal.recipe.title}
                                            className="meal-image-small"
                                        />
                                        <h3 className="meal-card-title">{meal.recipe.title}</h3>
                                        <div className="meal-card-info">
                                            <span>🔥 {meal.recipe.calories} cal</span>
                                            <span>🥘 {meal.recipe.ingredients?.length || 0} items</span>
                                        </div>
                                        <div className="meal-actions">
                                            <button
                                                onClick={() => handleConfirmMeal(meal._id)}
                                                className="meal-action-btn confirm"
                                            >
                                                ✓ Confirm
                                            </button>
                                            <button
                                                onClick={() => handleDeleteMeal(meal._id)}
                                                className="meal-action-btn delete"
                                            >
                                                ✕ Remove
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="meal-content empty">
                                        <div className="meal-icon">{MEAL_ICONS[mealType]}</div>
                                        <button className="add-meal-btn">
                                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                            </svg>
                                            Add Meal
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Smart Suggestions */}
                <div className="suggestions-section">
                    <div className="suggestions-header">
                        <h2 className="suggestions-title">
                            <span style={{ color: '#A78BFA' }}>Smart</span> Suggestions
                        </h2>
                    </div>
                    <div className="suggestions-grid">
                        {suggestions.map((recipe) => (
                            <div key={recipe._id} className="suggestion-card">
                                <h4>{recipe.title}</h4>
                                <p>{recipe.calories} cal • {recipe.ingredients?.length || 0} ingredients</p>
                                <span className="coverage-badge">{recipe.coverage || 100}% match</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
