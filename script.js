// =================================
// MEAL DATABASE
// =================================

const mealDatabase = {
    vegetarian: {
        breakfast: [
            { name: 'Poha with Vegetables', cost: 25, calories: 250, ingredients: ['Poha', 'Onion', 'Potato', 'Green Chili', 'Turmeric', 'Mustard Seeds'] },
            { name: 'Idli Sambar', cost: 30, calories: 280, ingredients: ['Idli Rice', 'Urad Dal', 'Sambar Dal', 'Tomato', 'Drumstick', 'Sambar Powder'] },
            { name: 'Upma', cost: 20, calories: 220, ingredients: ['Semolina', 'Onion', 'Green Chili', 'Curry Leaves', 'Mustard Seeds'] },
            { name: 'Aloo Paratha', cost: 35, calories: 320, ingredients: ['Wheat Flour', 'Potato', 'Onion', 'Spices', 'Ghee'] },
            { name: 'Vegetable Sandwich', cost: 30, calories: 280, ingredients: ['Bread', 'Cucumber', 'Tomato', 'Cheese', 'Butter', 'Coriander Chutney'] },
            { name: 'Dosa with Chutney', cost: 28, calories: 260, ingredients: ['Rice', 'Urad Dal', 'Coconut', 'Green Chili', 'Curry Leaves'] },
            { name: 'Oats Porridge', cost: 25, calories: 240, ingredients: ['Oats', 'Milk', 'Banana', 'Honey', 'Nuts'] }
        ],
        lunch: [
            { name: 'Dal Rice with Sabzi', cost: 45, calories: 450, ingredients: ['Rice', 'Toor Dal', 'Seasonal Vegetable', 'Onion', 'Tomato', 'Spices'] },
            { name: 'Chole Rice', cost: 50, calories: 480, ingredients: ['Rice', 'Chickpeas', 'Onion', 'Tomato', 'Garam Masala', 'Ginger-Garlic'] },
            { name: 'Rajma Chawal', cost: 48, calories: 470, ingredients: ['Rice', 'Kidney Beans', 'Onion', 'Tomato', 'Spices'] },
            { name: 'Veg Pulao with Raita', cost: 55, calories: 500, ingredients: ['Basmati Rice', 'Mixed Vegetables', 'Yogurt', 'Cucumber', 'Spices'] },
            { name: 'Paneer Butter Masala with Roti', cost: 70, calories: 520, ingredients: ['Paneer', 'Butter', 'Tomato', 'Cream', 'Wheat Flour', 'Spices'] },
            { name: 'Vegetable Biryani', cost: 65, calories: 510, ingredients: ['Basmati Rice', 'Mixed Vegetables', 'Yogurt', 'Biryani Masala', 'Saffron'] },
            { name: 'Kadhi Rice', cost: 42, calories: 430, ingredients: ['Rice', 'Yogurt', 'Besan', 'Pakora', 'Turmeric', 'Curry Leaves'] }
        ],
        dinner: [
            { name: 'Roti with Dal Fry', cost: 40, calories: 380, ingredients: ['Wheat Flour', 'Toor Dal', 'Onion', 'Tomato', 'Ghee', 'Spices'] },
            { name: 'Veg Khichdi', cost: 35, calories: 350, ingredients: ['Rice', 'Moong Dal', 'Mixed Vegetables', 'Turmeric', 'Ghee'] },
            { name: 'Chapati with Aloo Gobi', cost: 45, calories: 400, ingredients: ['Wheat Flour', 'Potato', 'Cauliflower', 'Spices'] },
            { name: 'Paratha with Curd', cost: 38, calories: 370, ingredients: ['Wheat Flour', 'Ghee', 'Yogurt', 'Pickle'] },
            { name: 'Mixed Veg Curry with Rice', cost: 50, calories: 420, ingredients: ['Rice', 'Mixed Vegetables', 'Coconut Milk', 'Curry Powder'] },
            { name: 'Palak Paneer with Roti', cost: 60, calories: 440, ingredients: ['Spinach', 'Paneer', 'Wheat Flour', 'Cream', 'Spices'] },
            { name: 'Sambhar Rice', cost: 42, calories: 400, ingredients: ['Rice', 'Toor Dal', 'Mixed Vegetables', 'Sambar Powder', 'Tamarind'] }
        ],
        snack: [
            { name: 'Masala Chai with Biscuits', cost: 15, calories: 150, ingredients: ['Tea', 'Milk', 'Sugar', 'Biscuits'] },
            { name: 'Fruit Salad', cost: 25, calories: 120, ingredients: ['Apple', 'Banana', 'Orange', 'Grapes', 'Lemon'] },
            { name: 'Samosa', cost: 20, calories: 180, ingredients: ['Wheat Flour', 'Potato', 'Peas', 'Spices', 'Oil'] },
            { name: 'Pakora', cost: 22, calories: 200, ingredients: ['Besan', 'Onion', 'Chili', 'Spices', 'Oil'] }
        ]
    },
    vegan: {
        breakfast: [
            { name: 'Poha', cost: 20, calories: 230, ingredients: ['Poha', 'Onion', 'Potato', 'Peanuts', 'Turmeric'] },
            { name: 'Upma', cost: 20, calories: 220, ingredients: ['Semolina', 'Onion', 'Green Chili', 'Curry Leaves'] },
            { name: 'Vegetable Dosa', cost: 25, calories: 250, ingredients: ['Rice', 'Urad Dal', 'Mixed Vegetables'] },
            { name: 'Chana Chaat', cost: 28, calories: 240, ingredients: ['Chickpeas', 'Onion', 'Tomato', 'Lemon', 'Spices'] },
            { name: 'Bread with Peanut Butter', cost: 22, calories: 260, ingredients: ['Bread', 'Peanut Butter', 'Banana'] },
            { name: 'Sabudana Khichdi', cost: 24, calories: 270, ingredients: ['Sabudana', 'Peanuts', 'Potato', 'Curry Leaves'] },
            { name: 'Ragi Porridge', cost: 26, calories: 220, ingredients: ['Ragi Flour', 'Jaggery', 'Cardamom'] }
        ],
        lunch: [
            { name: 'Dal Rice', cost: 40, calories: 420, ingredients: ['Rice', 'Toor Dal', 'Onion', 'Tomato', 'Spices'] },
            { name: 'Chole Rice', cost: 45, calories: 460, ingredients: ['Rice', 'Chickpeas', 'Onion', 'Tomato', 'Spices'] },
            { name: 'Veg Pulao', cost: 48, calories: 470, ingredients: ['Rice', 'Mixed Vegetables', 'Spices'] },
            { name: 'Rajma Chawal', cost: 46, calories: 450, ingredients: ['Rice', 'Kidney Beans', 'Onion', 'Tomato'] },
            { name: 'Mix Veg Curry with Rice', cost: 50, calories: 440, ingredients: ['Rice', 'Mixed Vegetables', 'Coconut Milk', 'Curry Powder'] },
            { name: 'Sambhar Rice', cost: 42, calories: 410, ingredients: ['Rice', 'Toor Dal', 'Vegetables', 'Sambar Powder'] },
            { name: 'Vegetable Biryani', cost: 58, calories: 490, ingredients: ['Rice', 'Mixed Vegetables', 'Biryani Masala'] }
        ],
        dinner: [
            { name: 'Roti with Dal', cost: 35, calories: 350, ingredients: ['Wheat Flour', 'Toor Dal', 'Onion', 'Spices'] },
            { name: 'Veg Khichdi', cost: 32, calories: 330, ingredients: ['Rice', 'Moong Dal', 'Vegetables', 'Turmeric'] },
            { name: 'Chapati with Mixed Veg', cost: 40, calories: 380, ingredients: ['Wheat Flour', 'Mixed Vegetables', 'Spices'] },
            { name: 'Paratha with Chutney', cost: 35, calories: 360, ingredients: ['Wheat Flour', 'Coriander Chutney', 'Pickle'] },
            { name: 'Rice with Curry', cost: 45, calories: 400, ingredients: ['Rice', 'Mixed Vegetables', 'Coconut Milk'] },
            { name: 'Roti with Chana Masala', cost: 42, calories: 390, ingredients: ['Wheat Flour', 'Chickpeas', 'Tomato', 'Spices'] },
            { name: 'Dal Tadka with Roti', cost: 38, calories: 370, ingredients: ['Wheat Flour', 'Toor Dal', 'Ghee Alternative', 'Spices'] }
        ],
        snack: [
            { name: 'Roasted Peanuts', cost: 15, calories: 140, ingredients: ['Peanuts', 'Salt'] },
            { name: 'Fruit Bowl', cost: 22, calories: 110, ingredients: ['Seasonal Fruits'] },
            { name: 'Samosa', cost: 20, calories: 180, ingredients: ['Wheat Flour', 'Potato', 'Spices'] },
            { name: 'Bhel Puri', cost: 18, calories: 160, ingredients: ['Puffed Rice', 'Vegetables', 'Chutney'] }
        ]
    },
    nonveg: {
        breakfast: [
            { name: 'Egg Bhurji with Bread', cost: 35, calories: 300, ingredients: ['Eggs', 'Bread', 'Onion', 'Tomato', 'Spices'] },
            { name: 'Omelette with Toast', cost: 32, calories: 280, ingredients: ['Eggs', 'Bread', 'Butter', 'Pepper'] },
            { name: 'Boiled Eggs with Paratha', cost: 38, calories: 320, ingredients: ['Eggs', 'Wheat Flour', 'Ghee'] },
            { name: 'Chicken Sandwich', cost: 50, calories: 350, ingredients: ['Bread', 'Chicken', 'Mayonnaise', 'Vegetables'] },
            { name: 'Egg Curry with Bread', cost: 40, calories: 340, ingredients: ['Eggs', 'Bread', 'Onion', 'Tomato', 'Spices'] },
            { name: 'Poha with Eggs', cost: 30, calories: 290, ingredients: ['Poha', 'Eggs', 'Onion', 'Spices'] },
            { name: 'Bread Omelette', cost: 28, calories: 270, ingredients: ['Eggs', 'Bread', 'Onion', 'Chili'] }
        ],
        lunch: [
            { name: 'Chicken Curry with Rice', cost: 85, calories: 580, ingredients: ['Chicken', 'Rice', 'Onion', 'Tomato', 'Yogurt', 'Spices'] },
            { name: 'Egg Curry with Roti', cost: 55, calories: 480, ingredients: ['Eggs', 'Wheat Flour', 'Onion', 'Tomato', 'Spices'] },
            { name: 'Fish Curry with Rice', cost: 90, calories: 560, ingredients: ['Fish', 'Rice', 'Coconut', 'Tamarind', 'Spices'] },
            { name: 'Chicken Biryani', cost: 95, calories: 620, ingredients: ['Chicken', 'Basmati Rice', 'Yogurt', 'Biryani Masala', 'Saffron'] },
            { name: 'Mutton Curry with Rice', cost: 110, calories: 650, ingredients: ['Mutton', 'Rice', 'Onion', 'Yogurt', 'Spices'] },
            { name: 'Butter Chicken with Roti', cost: 100, calories: 600, ingredients: ['Chicken', 'Butter', 'Cream', 'Wheat Flour', 'Spices'] },
            { name: 'Dal Rice with Chicken Fry', cost: 75, calories: 550, ingredients: ['Rice', 'Dal', 'Chicken', 'Spices'] }
        ],
        dinner: [
            { name: 'Chicken Curry with Roti', cost: 70, calories: 500, ingredients: ['Chicken', 'Wheat Flour', 'Onion', 'Tomato', 'Spices'] },
            { name: 'Egg Fried Rice', cost: 50, calories: 450, ingredients: ['Rice', 'Eggs', 'Vegetables', 'Soy Sauce'] },
            { name: 'Fish Fry with Rice', cost: 75, calories: 480, ingredients: ['Fish', 'Rice', 'Spices', 'Oil'] },
            { name: 'Chicken Pulao', cost: 80, calories: 530, ingredients: ['Chicken', 'Rice', 'Spices', 'Yogurt'] },
            { name: 'Keema with Roti', cost: 72, calories: 510, ingredients: ['Minced Meat', 'Wheat Flour', 'Onion', 'Spices'] },
            { name: 'Egg Curry with Rice', cost: 52, calories: 460, ingredients: ['Eggs', 'Rice', 'Onion', 'Tomato', 'Spices'] },
            { name: 'Tandoori Chicken with Roti', cost: 85, calories: 520, ingredients: ['Chicken', 'Yogurt', 'Wheat Flour', 'Tandoori Masala'] }
        ],
        snack: [
            { name: 'Chicken Pakora', cost: 35, calories: 220, ingredients: ['Chicken', 'Besan', 'Spices'] },
            { name: 'Egg Sandwich', cost: 28, calories: 200, ingredients: ['Eggs', 'Bread', 'Butter'] },
            { name: 'Chicken Roll', cost: 40, calories: 280, ingredients: ['Chicken', 'Paratha', 'Vegetables'] },
            { name: 'Boiled Eggs', cost: 20, calories: 140, ingredients: ['Eggs'] }
        ]
    },
    eggetarian: {
        breakfast: [
            { name: 'Egg Bhurji with Bread', cost: 35, calories: 300, ingredients: ['Eggs', 'Bread', 'Onion', 'Tomato', 'Spices'] },
            { name: 'Omelette with Toast', cost: 32, calories: 280, ingredients: ['Eggs', 'Bread', 'Butter', 'Pepper'] },
            { name: 'Boiled Eggs with Paratha', cost: 38, calories: 320, ingredients: ['Eggs', 'Wheat Flour', 'Ghee'] },
            { name: 'Egg Dosa', cost: 30, calories: 290, ingredients: ['Eggs', 'Rice', 'Urad Dal'] },
            { name: 'Poha with Egg', cost: 28, calories: 270, ingredients: ['Poha', 'Eggs', 'Onion', 'Spices'] },
            { name: 'Bread Omelette', cost: 28, calories: 270, ingredients: ['Eggs', 'Bread', 'Onion', 'Chili'] },
            { name: 'Egg Paratha', cost: 35, calories: 310, ingredients: ['Wheat Flour', 'Eggs', 'Spices'] }
        ],
        lunch: [
            { name: 'Egg Curry with Rice', cost: 55, calories: 480, ingredients: ['Eggs', 'Rice', 'Onion', 'Tomato', 'Spices'] },
            { name: 'Paneer Egg Masala with Roti', cost: 75, calories: 530, ingredients: ['Eggs', 'Paneer', 'Wheat Flour', 'Spices'] },
            { name: 'Dal Rice with Egg Fry', cost: 52, calories: 470, ingredients: ['Rice', 'Dal', 'Eggs', 'Spices'] },
            { name: 'Veg Pulao with Boiled Egg', cost: 58, calories: 490, ingredients: ['Rice', 'Vegetables', 'Eggs', 'Spices'] },
            { name: 'Chole with Egg Curry', cost: 60, calories: 510, ingredients: ['Chickpeas', 'Eggs', 'Rice', 'Spices'] },
            { name: 'Egg Biryani', cost: 65, calories: 540, ingredients: ['Eggs', 'Rice', 'Yogurt', 'Biryani Masala'] },
            { name: 'Mixed Veg with Egg Curry', cost: 62, calories: 500, ingredients: ['Vegetables', 'Eggs', 'Rice', 'Spices'] }
        ],
        dinner: [
            { name: 'Egg Curry with Roti', cost: 48, calories: 430, ingredients: ['Eggs', 'Wheat Flour', 'Onion', 'Tomato', 'Spices'] },
            { name: 'Egg Fried Rice', cost: 50, calories: 450, ingredients: ['Rice', 'Eggs', 'Vegetables', 'Soy Sauce'] },
            { name: 'Dal Fry with Egg', cost: 45, calories: 410, ingredients: ['Dal', 'Eggs', 'Wheat Flour', 'Spices'] },
            { name: 'Paneer Bhurji with Egg', cost: 68, calories: 490, ingredients: ['Paneer', 'Eggs', 'Wheat Flour', 'Spices'] },
            { name: 'Egg Masala with Rice', cost: 52, calories: 460, ingredients: ['Eggs', 'Rice', 'Onion', 'Tomato', 'Spices'] },
            { name: 'Vegetable Curry with Boiled Egg', cost: 55, calories: 470, ingredients: ['Vegetables', 'Eggs', 'Rice', 'Spices'] },
            { name: 'Egg Khichdi', cost: 42, calories: 400, ingredients: ['Rice', 'Moong Dal', 'Eggs', 'Turmeric'] }
        ],
        snack: [
            { name: 'Boiled Eggs', cost: 20, calories: 140, ingredients: ['Eggs'] },
            { name: 'Egg Sandwich', cost: 28, calories: 200, ingredients: ['Eggs', 'Bread', 'Butter'] },
            { name: 'Egg Pakora', cost: 25, calories: 190, ingredients: ['Eggs', 'Besan', 'Spices'] },
            { name: 'Egg Roll', cost: 32, calories: 240, ingredients: ['Eggs', 'Paratha', 'Vegetables'] }
        ]
    }
};

// =================================
// GROCERY PRICE DATABASE
// =================================

const groceryPrices = {
    // Grains & Staples
    'Rice': 60,
    'Basmati Rice': 120,
    'Wheat Flour': 40,
    'Semolina': 50,
    'Poha': 45,
    'Idli Rice': 70,
    'Urad Dal': 120,
    'Toor Dal': 110,
    'Moong Dal': 115,
    'Chickpeas': 90,
    'Kidney Beans': 95,
    'Sabudana': 60,
    'Ragi Flour': 55,
    'Bread': 35,
    'Besan': 80,
    
    // Vegetables
    'Onion': 40,
    'Tomato': 50,
    'Potato': 30,
    'Cauliflower': 35,
    'Green Chili': 60,
    'Curry Leaves': 20,
    'Coriander': 20,
    'Spinach': 30,
    'Mixed Vegetables': 50,
    'Seasonal Vegetable': 40,
    'Cucumber': 35,
    'Drumstick': 80,
    'Peas': 60,
    
    // Fruits
    'Banana': 40,
    'Apple': 120,
    'Orange': 80,
    'Grapes': 100,
    'Lemon': 60,
    'Seasonal Fruits': 70,
    
    // Dairy
    'Milk': 55,
    'Yogurt': 60,
    'Paneer': 350,
    'Butter': 450,
    'Ghee': 500,
    'Cream': 200,
    'Cheese': 400,
    
    // Proteins
    'Eggs': 6,
    'Chicken': 180,
    'Fish': 250,
    'Mutton': 550,
    'Minced Meat': 200,
    
    // Spices & Condiments
    'Turmeric': 80,
    'Mustard Seeds': 120,
    'Spices': 100,
    'Garam Masala': 150,
    'Ginger-Garlic': 100,
    'Sambar Powder': 120,
    'Biryani Masala': 150,
    'Tandoori Masala': 140,
    'Curry Powder': 110,
    'Soy Sauce': 90,
    'Pickle': 120,
    'Coriander Chutney': 30,
    
    // Oils & Nuts
    'Oil': 120,
    'Peanuts': 100,
    'Nuts': 600,
    'Peanut Butter': 250,
    'Coconut': 40,
    'Coconut Milk': 80,
    
    // Others
    'Tea': 300,
    'Sugar': 45,
    'Biscuits': 30,
    'Salt': 20,
    'Pepper': 200,
    'Honey': 250,
    'Jaggery': 60,
    'Cardamom': 800,
    'Oats': 120,
    'Mayonnaise': 150,
    'Tamarind': 100,
    'Saffron': 2000
};

// =================================
// GLOBAL STATE
// =================================

let currentMealPlan = null;
let currentGroceryList = null;
let currentConfig = null;

// =================================
// MEAL PLAN GENERATOR
// =================================

/**
 * Generates a 7-day meal plan based on user preferences
 */
function generateMealPlan(config) {
    const { budget, dietType, restrictions, mealsPerDay, people } = config;
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const mealPlan = [];
    
    const meals = mealDatabase[dietType];
    const budgetPerDay = budget / 7;
    
    days.forEach((day, index) => {
        const dayMeals = [];
        let dayCost = 0;
        
        // Generate meals based on mealsPerDay
        const mealTypes = getMealTypes(mealsPerDay);
        
        mealTypes.forEach(mealType => {
            const availableMeals = filterMealsByRestrictions(meals[mealType], restrictions);
            const selectedMeal = selectRandomMeal(availableMeals);
            const mealCost = calculateMealCost(selectedMeal, people);
            
            dayMeals.push({
                type: mealType,
                ...selectedMeal,
                cost: mealCost
            });
            
            dayCost += mealCost;
        });
        
        mealPlan.push({
            day,
            meals: dayMeals,
            totalCost: Math.round(dayCost)
        });
    });
    
    return mealPlan;
}

/**
 * Determines which meal types to include based on meals per day
 */
function getMealTypes(mealsPerDay) {
    switch(mealsPerDay) {
        case 2:
            return ['breakfast', 'dinner'];
        case 3:
            return ['breakfast', 'lunch', 'dinner'];
        case 4:
            return ['breakfast', 'snack', 'lunch', 'dinner'];
        default:
            return ['breakfast', 'lunch', 'dinner'];
    }
}

/**
 * Filters meals based on dietary restrictions
 */
function filterMealsByRestrictions(meals, restrictions) {
    if (!restrictions || restrictions.length === 0) {
        return meals;
    }
    
    return meals.filter(meal => {
        const ingredients = meal.ingredients.map(i => i.toLowerCase());
        
        if (restrictions.includes('dairy-free')) {
            const dairyItems = ['milk', 'yogurt', 'paneer', 'butter', 'ghee', 'cream', 'cheese', 'curd'];
            if (ingredients.some(ing => dairyItems.some(dairy => ing.includes(dairy)))) {
                return false;
            }
        }
        
        if (restrictions.includes('gluten-free')) {
            const glutenItems = ['wheat', 'bread', 'roti', 'chapati', 'paratha', 'semolina'];
            if (ingredients.some(ing => glutenItems.some(gluten => ing.includes(gluten)))) {
                return false;
            }
        }
        
        if (restrictions.includes('nut-free')) {
            const nutItems = ['peanut', 'nuts', 'almond', 'cashew'];
            if (ingredients.some(ing => nutItems.some(nut => ing.includes(nut)))) {
                return false;
            }
        }
        
        return true;
    });
}

/**
 * Selects a random meal from available options
 */
function selectRandomMeal(meals) {
    const randomIndex = Math.floor(Math.random() * meals.length);
    return { ...meals[randomIndex] };
}

/**
 * Calculates meal cost based on number of people
 */
function calculateMealCost(meal, people) {
    return Math.round(meal.cost * people);
}

// =================================
// GROCERY LIST GENERATOR
// =================================

/**
 * Generates grocery list from meal plan
 */
function generateGroceryList(mealPlan) {
    const groceryItems = {};
    
    mealPlan.forEach(day => {
        day.meals.forEach(meal => {
            meal.ingredients.forEach(ingredient => {
                if (groceryItems[ingredient]) {
                    groceryItems[ingredient].quantity += 1;
                } else {
                    groceryItems[ingredient] = {
                        quantity: 1,
                        price: groceryPrices[ingredient] || 50
                    };
                }
            });
        });
    });
    
    // Categorize items
    const categorized = categorizeGroceries(groceryItems);
    return categorized;
}

/**
 * Categorizes grocery items
 */
function categorizeGroceries(items) {
    const categories = {
        'Grains & Staples': [],
        'Vegetables': [],
        'Fruits': [],
        'Proteins': [],
        'Dairy': [],
        'Spices & Condiments': [],
        'Others': []
    };
    
    const categoryMapping = {
        'Rice': 'Grains & Staples',
        'Basmati Rice': 'Grains & Staples',
        'Wheat Flour': 'Grains & Staples',
        'Semolina': 'Grains & Staples',
        'Poha': 'Grains & Staples',
        'Idli Rice': 'Grains & Staples',
        'Bread': 'Grains & Staples',
        'Ragi Flour': 'Grains & Staples',
        'Sabudana': 'Grains & Staples',
        'Besan': 'Grains & Staples',
        'Oats': 'Grains & Staples',
        
        'Onion': 'Vegetables',
        'Tomato': 'Vegetables',
        'Potato': 'Vegetables',
        'Cauliflower': 'Vegetables',
        'Green Chili': 'Vegetables',
        'Curry Leaves': 'Vegetables',
        'Coriander': 'Vegetables',
        'Spinach': 'Vegetables',
        'Mixed Vegetables': 'Vegetables',
        'Seasonal Vegetable': 'Vegetables',
        'Cucumber': 'Vegetables',
        'Drumstick': 'Vegetables',
        'Peas': 'Vegetables',
        
        'Banana': 'Fruits',
        'Apple': 'Fruits',
        'Orange': 'Fruits',
        'Grapes': 'Fruits',
        'Lemon': 'Fruits',
        'Seasonal Fruits': 'Fruits',
        
        'Urad Dal': 'Proteins',
        'Toor Dal': 'Proteins',
        'Moong Dal': 'Proteins',
        'Chickpeas': 'Proteins',
        'Kidney Beans': 'Proteins',
        'Eggs': 'Proteins',
        'Chicken': 'Proteins',
        'Fish': 'Proteins',
        'Mutton': 'Proteins',
        'Minced Meat': 'Proteins',
        'Peanuts': 'Proteins',
        'Nuts': 'Proteins',
        
        'Milk': 'Dairy',
        'Yogurt': 'Dairy',
        'Paneer': 'Dairy',
        'Butter': 'Dairy',
        'Ghee': 'Dairy',
        'Cream': 'Dairy',
        'Cheese': 'Dairy',
        
        'Turmeric': 'Spices & Condiments',
        'Mustard Seeds': 'Spices & Condiments',
        'Spices': 'Spices & Condiments',
        'Garam Masala': 'Spices & Condiments',
        'Ginger-Garlic': 'Spices & Condiments',
        'Sambar Powder': 'Spices & Condiments',
        'Biryani Masala': 'Spices & Condiments',
        'Tandoori Masala': 'Spices & Condiments',
        'Curry Powder': 'Spices & Condiments',
        'Soy Sauce': 'Spices & Condiments',
        'Pickle': 'Spices & Condiments',
        'Coriander Chutney': 'Spices & Condiments',
        'Salt': 'Spices & Condiments',
        'Pepper': 'Spices & Condiments'
    };
    
    Object.entries(items).forEach(([name, data]) => {
        const category = categoryMapping[name] || 'Others';
        categories[category].push({
            name,
            quantity: data.quantity,
            price: data.price
        });
    });
    
    // Remove empty categories
    Object.keys(categories).forEach(key => {
        if (categories[key].length === 0) {
            delete categories[key];
        }
    });
    
    return categories;
}

/**
 * Calculates total grocery cost
 */
function calculateGroceryTotal(groceryList) {
    let total = 0;
    Object.values(groceryList).forEach(category => {
        category.forEach(item => {
            total += item.price;
        });
    });
    return Math.round(total);
}

// =================================
// UI RENDERING
// =================================

/**
 * Renders the meal plan to the DOM
 */
function renderMealPlan(mealPlan) {
    const container = document.getElementById('mealPlan');
    container.innerHTML = '';
    
    mealPlan.forEach(day => {
        const dayCard = document.createElement('div');
        dayCard.className = 'day-card fade-in';
        
        const mealsHTML = day.meals.map(meal => `
            <div class="meal-item">
                <div class="meal-type">${meal.type}</div>
                <div class="meal-name">${meal.name}</div>
                <div class="meal-details">
                    <span class="meal-cost">₹${meal.cost}</span>
                    <span class="meal-calories">${meal.calories} cal</span>
                </div>
            </div>
        `).join('');
        
        dayCard.innerHTML = `
            <div class="day-header">
                <div class="day-name">${day.day}</div>
                <div class="day-cost">₹${day.totalCost}</div>
            </div>
            <div class="meals-list">
                ${mealsHTML}
            </div>
        `;
        
        container.appendChild(dayCard);
    });
}

/**
 * Renders the grocery list to the DOM
 */
function renderGroceryList(groceryList) {
    const container = document.getElementById('groceryList');
    container.innerHTML = '';
    
    Object.entries(groceryList).forEach(([categoryName, items]) => {
        const categoryTotal = items.reduce((sum, item) => sum + item.price, 0);
        
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'grocery-category fade-in';
        
        const itemsHTML = items.map(item => `
            <div class="grocery-item">
                <div>
                    <span class="item-name">${item.name}</span>
                    <span class="item-quantity">(${item.quantity}x)</span>
                </div>
                <span class="item-price">₹${item.price}</span>
            </div>
        `).join('');
        
        categoryDiv.innerHTML = `
            <div class="category-header">
                <div class="category-name">${categoryName}</div>
                <div class="category-total">₹${categoryTotal}</div>
            </div>
            <div class="items-list">
                ${itemsHTML}
            </div>
        `;
        
        container.appendChild(categoryDiv);
    });
    
    // Add total
    const total = calculateGroceryTotal(groceryList);
    const totalDiv = document.createElement('div');
    totalDiv.className = 'grocery-total fade-in';
    totalDiv.innerHTML = `
        <div class="grocery-total-label">Total Grocery Cost</div>
        <div class="grocery-total-amount">₹${total}</div>
    `;
    container.appendChild(totalDiv);
}

/**
 * Renders budget summary
 */
function renderBudgetSummary(mealPlan, groceryList, budget, people) {
    const container = document.getElementById('budgetSummary');
    
    const totalMealCost = mealPlan.reduce((sum, day) => sum + day.totalCost, 0);
    const totalGroceryCost = calculateGroceryTotal(groceryList);
    const difference = budget - totalGroceryCost;
    const isUnderBudget = difference >= 0;
    
    const costPerPerson = Math.round(totalGroceryCost / people);
    
    container.innerHTML = `
        <h2>Budget Summary</h2>
        <div class="budget-info">
            <div class="budget-item">
                <div class="budget-item-label">Weekly Budget</div>
                <div class="budget-item-value">₹${budget}</div>
            </div>
            <div class="budget-item">
                <div class="budget-item-label">Total Cost</div>
                <div class="budget-item-value">₹${totalGroceryCost}</div>
            </div>
            <div class="budget-item">
                <div class="budget-item-label">Cost Per Person</div>
                <div class="budget-item-value">₹${costPerPerson}</div>
            </div>
        </div>
        <div class="budget-status ${isUnderBudget ? 'under' : 'over'}">
            ${isUnderBudget 
                ? `🎉 You're under budget by ₹${Math.abs(difference)}!` 
                : `⚠️ Over budget by ₹${Math.abs(difference)}`
            }
        </div>
    `;
}

// =================================
// DOWNLOAD FUNCTIONALITY
// =================================

/**
 * Downloads grocery list as text file
 */
function downloadGroceryList() {
    if (!currentGroceryList || !currentConfig) return;
    
    let content = '=================================\n';
    content += 'BUDGET MEAL GENIUS - GROCERY LIST\n';
    content += '=================================\n\n';
    content += `Date: ${new Date().toLocaleDateString()}\n`;
    content += `Budget: ₹${currentConfig.budget}\n`;
    content += `Diet Type: ${currentConfig.dietType}\n`;
    content += `People: ${currentConfig.people}\n\n`;
    
    Object.entries(currentGroceryList).forEach(([categoryName, items]) => {
        content += `\n${categoryName.toUpperCase()}\n`;
        content += '-'.repeat(40) + '\n';
        items.forEach(item => {
            content += `☐ ${item.name} (${item.quantity}x) - ₹${item.price}\n`;
        });
    });
    
    const total = calculateGroceryTotal(currentGroceryList);
    content += `\n${'='.repeat(40)}\n`;
    content += `TOTAL: ₹${total}\n`;
    content += `${'='.repeat(40)}\n`;
    
    // Create and download file
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grocery-list-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// =================================
// EVENT HANDLERS
// =================================

/**
 * Handles form submission
 */
function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const budget = parseInt(formData.get('budget'));
    const people = parseInt(formData.get('people'));
    const dietType = formData.get('dietType');
    const mealsPerDay = parseInt(formData.get('mealsPerDay'));
    
    // Get dietary restrictions
    const restrictions = Array.from(document.querySelectorAll('input[name="restrictions"]:checked'))
        .map(checkbox => checkbox.value);
    
    const config = {
        budget,
        people,
        dietType,
        mealsPerDay,
        restrictions
    };
    
    // Generate meal plan and grocery list
    currentConfig = config;
    currentMealPlan = generateMealPlan(config);
    currentGroceryList = generateGroceryList(currentMealPlan);
    
    // Render results
    renderBudgetSummary(currentMealPlan, currentGroceryList, budget, people);
    renderMealPlan(currentMealPlan);
    renderGroceryList(currentGroceryList);
    
    // Show results section
    document.getElementById('inputSection').classList.add('hidden');
    document.getElementById('resultsSection').classList.remove('hidden');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Handles regenerate button click
 */
function handleRegenerate() {
    if (!currentConfig) return;
    
    // Generate new meal plan
    currentMealPlan = generateMealPlan(currentConfig);
    currentGroceryList = generateGroceryList(currentMealPlan);
    
    // Re-render
    renderBudgetSummary(currentMealPlan, currentGroceryList, currentConfig.budget, currentConfig.people);
    renderMealPlan(currentMealPlan);
    renderGroceryList(currentGroceryList);
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Handles back button click
 */
function handleBack() {
    document.getElementById('resultsSection').classList.add('hidden');
    document.getElementById('inputSection').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =================================
// INITIALIZATION
// =================================

/**
 * Initialize the application
 */
function init() {
    const form = document.getElementById('mealPlanForm');
    const regenerateBtn = document.getElementById('regenerateBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    const backBtn = document.getElementById('backBtn');
    
    form.addEventListener('submit', handleFormSubmit);
    regenerateBtn.addEventListener('click', handleRegenerate);
    downloadBtn.addEventListener('click', downloadGroceryList);
    backBtn.addEventListener('click', handleBack);
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
