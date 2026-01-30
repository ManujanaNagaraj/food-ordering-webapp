# 🍔 Food Ordering Web App

A modern, responsive food ordering web application built with React and Vite. Perfect for restaurants implementing QR code-based table ordering systems.

![React](https://img.shields.io/badge/React-18-blue)
![Vite](https://img.shields.io/badge/Vite-5-purple)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-cyan)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### Customer Experience
- 📱 **Mobile-First Design** - Optimized for phones and tablets
- 🍕 **Browse Menu** - Filter items by category (Burgers, Pizza, Beverages, Sides)
- 🛒 **Smart Cart** - Real-time quantity controls with add/remove buttons
- 💰 **Live Pricing** - Automatic calculation of subtotal, tax, and service charges
- 📝 **Order Customization** - Table number input and special instructions
- ✅ **Order Confirmation** - Beautiful success page with order details
- 🍎 **Dietary Info** - Clear veg/non-veg badges on all items
- 🔔 **Toast Notifications** - Instant feedback for user actions

### Technical Features
- ⚡ **Fast Loading** - Built with Vite for optimal performance
- 🎨 **Smooth Animations** - Custom CSS animations and transitions
- 📦 **Context API** - Centralized state management for cart
- 🖼️ **Image Fallbacks** - Graceful error handling for missing images
- 📱 **Responsive Design** - Works on all screen sizes
- 🎯 **Type Safety** - React best practices with hooks

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd food
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The build output will be in the `dist` folder.

## 📁 Project Structure

```
food/
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── FoodCard.jsx         # Menu item card with quantity controls
│   │   ├── CartSummary.jsx      # Fixed bottom cart bar
│   │   └── ImageWithFallback.jsx # Image error handling
│   ├── pages/             # Page components
│   │   ├── CustomerMenu.jsx     # Main menu page
│   │   ├── Checkout.jsx         # Checkout and payment
│   │   └── OrderSuccess.jsx     # Order confirmation
│   ├── context/           # React Context providers
│   │   ├── CartContext.jsx      # Cart state management
│   │   └── ToastContext.jsx     # Toast notifications
│   ├── data/              # Static data
│   │   └── menuData.js          # Menu items and categories
│   ├── App.jsx            # Main app with routing
│   ├── main.jsx           # React entry point
│   └── index.css          # Global styles and animations
├── public/                # Static assets
├── package.json
└── vite.config.js
```

## 🎯 How It Works

### User Flow

1. **Browse Menu** → Customer scans QR code and opens menu
2. **Add Items** → Click "Add" button or use +/- to adjust quantities
3. **View Cart** → Cart summary appears at bottom with total
4. **Checkout** → Click cart summary to proceed to checkout
5. **Enter Details** → Provide table number and special instructions
6. **Place Order** → Confirm order and receive order ID
7. **Order Success** → View order summary with estimated time

### Cart Logic

```javascript
// Smart quantity management
- Click "Add" → Item added with qty = 1
- Click "+" → Increment quantity
- Click "-" → Decrement quantity or remove if qty = 1

// Real-time calculations
Subtotal = Σ(item.price × item.qty)
Tax = Subtotal × 5% (GST)
Service Charge = ₹20
Grand Total = Subtotal + Tax + Service Charge
```

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI framework with hooks |
| **Vite 5** | Build tool and dev server |
| **React Router** | Client-side routing |
| **Tailwind CSS** | Utility-first styling |
| **Lucide React** | Beautiful icon library |
| **Context API** | Global state management |

## 📸 Screenshots

### Menu Page
Browse items by category with smooth animations

### Checkout Page
Review order with quantity controls and pricing breakdown

### Order Success
Confirmation page with order ID and estimated time

## 🎨 Customization

### Adding Menu Items

Edit `src/data/menuData.js`:

```javascript
export const menuItems = [
  {
    id: 1,
    name: "Your Item Name",
    price: 199,
    category: "Burger", // or Pizza, Beverages, Sides
    isVeg: true,        // or false
    image: "https://your-image-url.jpg",
    description: "Delicious description"
  },
  // Add more items...
];
```

### Changing Colors

Update Tailwind colors in components or create custom theme in `tailwind.config.js`

### Modifying Tax/Charges

Edit calculations in `src/pages/Checkout.jsx`:

```javascript
const tax = Math.round(subtotal * 0.05); // Change 0.05 to your tax rate
const serviceCharge = 20; // Change service charge amount
```

## 🔜 Future Enhancements

- [ ] Kitchen/Admin dashboard for order management
- [ ] Real-time order status updates with WebSockets
- [ ] Backend API integration (Node.js/Express)
- [ ] Payment gateway integration
- [ ] Order history and tracking
- [ ] User authentication for saved preferences
- [ ] Multi-language support
- [ ] Dark mode toggle

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Built with ❤️ for modern restaurants

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Images from [Unsplash](https://unsplash.com/)
- Inspired by modern food delivery apps

---

**Ready to serve delicious food digitally! 🍽️**
