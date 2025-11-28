# 🍽️ Smart Food Planner

A beautiful full-stack web application for meal planning, recipe management, and pantry inventory tracking with a stunning glassmorphism UI.

![Smart Food Planner](https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=400&fit=crop)

## ✨ Features

### 🎨 Glassmorphism UI
- **Purple/Violet Theme**: Beautiful dark violet gradient background with frosted glass effects
- **Smooth Animations**: Hover effects, transitions, and micro-interactions
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### 🍳 Core Features
- **Dashboard**: Overview of your meal plans with food images and favorites
- **Recipe Management**: Browse, search, add, and favorite recipes
- **Meal Planner**: Weekly meal planning with drag-and-drop interface
- **Pantry Inventory**: Track ingredients with expiry dates and low stock alerts
- **Smart Suggestions**: AI-powered recipe recommendations based on available ingredients

### 🔐 Authentication
- JWT-based secure authentication
- User signup and login
- Protected routes

## 🚀 Tech Stack

### Frontend
- **React** with Vite
- **Vanilla CSS** (Glassmorphism design)
- **React Router** for navigation
- **Axios** for API calls

### Backend
- **Node.js** with Express
- **MongoDB Atlas** for database
- **JWT** for authentication
- **Mock Mode** fallback for development

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/Krishnakoushik21/smart-food-planner.git
cd smart-food-planner
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Install frontend dependencies**
```bash
cd ../frontend
npm install
```

4. **Configure environment variables**

Create `backend/.env`:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

5. **Start the application**

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run dev
```

6. **Open your browser**
Navigate to `http://localhost:5174`

## 🎯 Usage

1. **Sign up** or **Login** to your account
2. **Add ingredients** to your pantry inventory
3. **Browse recipes** or add your own
4. **Plan your meals** for the week
5. **Mark favorites** by clicking the heart icon
6. **Track expiry dates** and get low stock alerts

## 📸 Screenshots

### Dashboard
Beautiful glassmorphism dashboard with meal cards and favorites

### Recipes
Browse and manage your recipe collection

### Meal Planner
Plan your weekly meals with an intuitive interface

### Inventory
Track your pantry items with expiry alerts

## 🛠️ Development

### Mock Mode
The backend automatically switches to Mock Mode if MongoDB is unavailable, allowing you to develop without a database connection.

### API Endpoints

**Authentication:**
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login

**Recipes:**
- `GET /api/recipes` - Get all recipes
- `POST /api/recipes` - Create recipe
- `POST /api/recipes/:id/favorite` - Toggle favorite

**Inventory:**
- `GET /api/ingredients` - Get all ingredients
- `POST /api/ingredients` - Add ingredient
- `PUT /api/ingredients/:id` - Update ingredient
- `DELETE /api/ingredients/:id` - Delete ingredient

**Meal Plan:**
- `GET /api/mealplan` - Get weekly plan
- `POST /api/mealplan` - Add meal
- `DELETE /api/mealplan/:id` - Remove meal

## 🎨 Design System

### Colors
- **Primary Purple**: `#8B5CF6`
- **Primary Violet**: `#7C3AED`
- **Light Purple**: `#A78BFA`
- **Dark Background**: `#1A0B2E` to `#2D1B4E`

### Glass Effect
```css
background: rgba(255, 255, 255, 0.1);
backdrop-filter: blur(20px);
border: 1px solid rgba(255, 255, 255, 0.2);
```

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 👨‍💻 Author

Created with ❤️ by Krishna

## 🙏 Acknowledgments

- Food images from [Unsplash](https://unsplash.com)
- Icons from Heroicons
- Font: Inter from Google Fonts
