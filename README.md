# Break Point Café - Food Ordering Web App

A modern, responsive food ordering web application built with React and Tailwind CSS.

## Features

- 🍔 Browse menu by categories (Burgers, Pizza, Beverages, Sides)
- 🔍 Search functionality for food items
- 🛒 Shopping cart with real-time updates
- 📱 Fully responsive design
- 🎨 Modern UI with smooth animations
- 💳 Checkout process with order confirmation
- 🎯 Toast notifications for user feedback
- ✨ Popular items marked with badges
- 🌱 Veg/Non-veg indicators

## Tech Stack

- **Frontend Framework**: React 19
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Package Manager**: npm

## Project Structure

```
food/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/           # Page components
│   ├── context/         # React context providers
│   ├── data/            # Static data (menu items)
│   ├── constants/       # App constants
│   ├── utils/           # Utility functions
│   ├── hooks/           # Custom React hooks
│   ├── App.jsx         # Main app component with routing
│   └── main.jsx        # App entry point
├── public/              # Static assets
└── index.html          # HTML template
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd food
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features in Detail

### Menu System
- Dynamic menu rendering with categories
- Image fallback handling
- Smooth hover effects and animations
- Popular items highlighting

### Cart Management
- Add/remove items with quantity control
- Real-time cart total calculation
- Persistent cart state using Context API
- Smooth cart summary at the bottom

### Checkout Flow
1. Review cart items
2. Add table number and special instructions
3. Place order and get confirmation
4. Order success page with order ID and details

### Toast Notifications
- Success, error, info, and warning toast types
- Auto-dismiss after 3 seconds
- Smooth slide-in animations

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is for educational purposes.
