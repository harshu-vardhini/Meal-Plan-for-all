# 🍽️ Budget Meal Genius

An AI-powered budget-friendly meal planner that helps you eat healthy within your weekly budget. Works as a smart meal kit alternative with personalized meal plans and auto-generated grocery lists.

![Budget Meal Genius](https://img.shields.io/badge/version-1.0.0-green.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## ✨ Features

### Core Functionality
- **Smart Meal Planning**: Generate 7-day meal plans based on your preferences
- **Budget Management**: Stay within your weekly grocery budget
- **Dietary Customization**: Support for Vegetarian, Vegan, Non-Veg, and Eggetarian diets
- **Restriction Support**: Dairy-free, Gluten-free, and Nut-free options
- **Flexible Meal Frequency**: Choose 2, 3, or 4 meals per day
- **Multi-Person Planning**: Plan for 1-10 people

### Additional Features
- **Auto-Generated Grocery Lists**: Organized by category (Vegetables, Fruits, Grains, Proteins, etc.)
- **Budget Feedback**: Real-time budget status with clear indicators
- **Cost Breakdown**: Per-meal and per-day cost estimates
- **Calorie Tracking**: Approximate calorie counts for each meal
- **Downloadable Lists**: Export grocery list as text file
- **Regenerate Plans**: Get new meal suggestions instantly
- **Mobile-First Design**: Fully responsive on all devices

## 🚀 Quick Start

### Option 1: Run Locally
1. Download all three files: `index.html`, `style.css`, `script.js`
2. Place them in the same folder
3. Open `index.html` in your web browser
4. That's it! No server required.

### Option 2: Deploy on GitHub Pages

#### Step 1: Create a GitHub Repository
1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name it something like `budget-meal-genius`
5. Choose "Public" (required for free GitHub Pages)
6. Click "Create repository"

#### Step 2: Upload Your Files
**Using GitHub Web Interface:**
1. In your new repository, click "Add file" → "Upload files"
2. Drag and drop these three files:
   - `index.html`
   - `style.css`
   - `script.js`
3. Add a commit message like "Initial commit"
4. Click "Commit changes"

**Using Git Command Line:**
```bash
# Initialize git in your project folder
git init

# Add all files
git add .

# Commit the files
git commit -m "Initial commit"

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR-USERNAME/budget-meal-genius.git

# Push to GitHub
git branch -M main
git push -u origin main
```

#### Step 3: Enable GitHub Pages
1. In your repository, click "Settings" (top menu)
2. Scroll down and click "Pages" (left sidebar)
3. Under "Source", select "Deploy from a branch"
4. Under "Branch", select "main" and folder "/ (root)"
5. Click "Save"
6. Wait 1-2 minutes for deployment

#### Step 4: Access Your Live App
Your app will be live at:
```
https://YOUR-USERNAME.github.io/budget-meal-genius/
```

Example: If your username is `johndoe`, your site will be:
```
https://johndoe.github.io/budget-meal-genius/
```

## 📱 How to Use

### 1. Fill Out Your Preferences
- **Weekly Budget**: Enter your grocery budget (₹500 - ₹10,000)
- **Number of People**: Specify how many people you're cooking for
- **Diet Type**: Choose from Vegetarian, Vegan, Non-Veg, or Eggetarian
- **Dietary Restrictions**: Select any restrictions (dairy-free, gluten-free, nut-free)
- **Meals Per Day**: Choose 2, 3, or 4 meals

### 2. Generate Your Meal Plan
- Click "Generate My Meal Plan ✨"
- View your personalized 7-day meal plan
- See cost breakdown per meal and per day
- Check calorie estimates for each meal

### 3. Review Your Grocery List
- Automatically generated from your meal plan
- Organized by category for easy shopping
- Shows quantities and estimated costs
- Displays total grocery cost

### 4. Download & Shop
- Click "📥 Download Grocery List" to save as text file
- Use it while shopping
- Stay within your budget!

### 5. Need Changes?
- Click "🔄 Regenerate Plan" for new meal suggestions
- Click "← Back to Form" to adjust your preferences

## 🎨 Design Features

### Color Palette
- **Primary Green**: #4CAF50 - Fresh, healthy, approachable
- **Secondary Green**: #8BC34A - Complementary accent
- **Beige Background**: #F5F5F0 - Warm, neutral base
- **Orange Accent**: #FFA726 - Highlights and calls-to-action

### User Experience
- **Mobile-First**: Optimized for smartphones
- **Clean Interface**: Minimal, uncluttered design
- **Clear Typography**: Easy-to-read fonts
- **Smooth Animations**: Subtle fade-in effects
- **Intuitive Navigation**: Logical flow and clear CTAs

## 🛠️ Technical Details

### Tech Stack
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with custom properties
- **Vanilla JavaScript**: No framework dependencies
- **100% Frontend**: No backend required

### Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

### File Structure
```
budget-meal-genius/
│
├── index.html          # Main HTML structure
├── style.css           # All styling and responsive design
├── script.js           # Application logic and data
└── README.md           # Documentation (this file)
```

## 📊 Data Structure

### Meal Database
- 70+ meal options across all diet types
- Each meal includes:
  - Name
  - Base cost
  - Calorie estimate
  - Ingredient list

### Grocery Pricing
- 80+ common grocery items
- Market-based pricing (₹)
- Categorized for easy organization

## 🔧 Customization

### Adding New Meals
Edit `script.js` and add meals to the `mealDatabase` object:

```javascript
vegetarian: {
    breakfast: [
        { 
            name: 'Your Meal Name', 
            cost: 25, 
            calories: 250, 
            ingredients: ['Ingredient 1', 'Ingredient 2'] 
        }
    ]
}
```

### Updating Prices
Modify the `groceryPrices` object in `script.js`:

```javascript
const groceryPrices = {
    'Rice': 60,
    'Wheat Flour': 40,
    // Add or update prices here
};
```

### Changing Colors
Update CSS variables in `style.css`:

```css
:root {
    --primary-color: #4CAF50;
    --accent-color: #FFA726;
    /* Modify colors here */
}
```

## 🎯 Future Enhancements (Ideas)

- [ ] PDF download for grocery lists
- [ ] Recipe instructions for each meal
- [ ] Nutritional breakdown (protein, carbs, fats)
- [ ] Save favorite meal plans
- [ ] Share meal plans via link
- [ ] Integration with grocery delivery apps
- [ ] Weekly meal prep tips
- [ ] Seasonal ingredient recommendations
- [ ] Cost comparison across different stores
- [ ] Meal substitution suggestions

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 💡 Tips for Best Results

1. **Be Realistic**: Set a budget that matches your actual grocery spending
2. **Check Restrictions**: Ensure dietary restrictions are properly selected
3. **Regenerate**: Try regenerating a few times to find your perfect plan
4. **Download Lists**: Save your grocery list before shopping
5. **Update Prices**: Adjust grocery prices in the code to match your local market

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing documentation
- Review the code comments

## 🌟 Acknowledgments

Built with:
- Love for budget-conscious food lovers ❤️
- Modern web technologies
- User-centric design principles

---

**Made with ❤️ for healthy eating on a budget**

*Version 1.0.0 - February 2026*
