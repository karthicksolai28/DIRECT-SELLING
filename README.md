# FarmDirect - Direct Selling Platform for Farmers & Consumers

A modern MERN stack application that connects farmers directly with consumers, eliminating middlemen and ensuring fair prices for both parties.

## 🌟 Features

### For Farmers
- **Direct Sales**: Sell products directly to consumers without intermediaries
- **Product Management**: Easy product listing with images, pricing, and inventory management
- **Order Management**: Track orders, update status, and manage deliveries
- **Dashboard**: Comprehensive analytics and sales insights
- **Profile Management**: Showcase farm information and build trust

### For Consumers
- **Fresh Products**: Access farm-fresh produce directly from local farmers
- **Search & Filter**: Find products by category, price, location, and more
- **Secure Ordering**: Safe and secure ordering process with multiple payment options
- **Order Tracking**: Real-time order status updates
- **Reviews & Ratings**: Rate products and provide feedback

## 🛠 Technology Stack

### Frontend
- **React 19** - Modern React with hooks
- **Bootstrap 5** - Responsive UI framework
- **React Router** - Client-side routing
- **Vite** - Fast build tool and development server
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

## 📁 Project Structure

```
farm-direct-selling/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React context
│   │   ├── services/       # API services
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                 # Express backend
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Custom middleware
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── .env
│   ├── index.js
│   └── package.json
├── package.json            # Root package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd farm-direct-selling
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install client dependencies
   cd client
   npm install
   
   # Install server dependencies
   cd ../server
   npm install
   ```

3. **Environment Setup**
   
   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/farmdirect
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

4. **Database Setup**
   
   Make sure MongoDB is running on your system or use MongoDB Atlas for a cloud database.

### Running the Application

#### Development Mode

1. **Start the backend server**
   ```bash
   cd server
   npm run dev
   ```
   The server will start on `http://localhost:5000`

2. **Start the frontend development server**
   ```bash
   cd client
   npm run dev
   ```
   The frontend will start on `http://localhost:3000`

#### Production Mode

1. **Build the frontend**
   ```bash
   cd client
   npm run build
   ```

2. **Start the production server**
   ```bash
   cd server
   npm start
   ```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Products
- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (farmer only)
- `PUT /api/products/:id` - Update product (farmer only)
- `DELETE /api/products/:id` - Delete product (farmer only)
- `GET /api/products/my/products` - Get farmer's products

### Orders
- `POST /api/orders` - Create new order (consumer only)
- `GET /api/orders/my` - Get user's orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/status` - Update order status (farmer only)
- `POST /api/orders/:id/review` - Add review/rating

### Users
- `GET /api/users/stats` - Get user statistics
- `GET /api/users/farmers` - Get all farmers
- `GET /api/users/farmers/:id` - Get farmer profile

## 🎨 UI Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern UI**: Clean, intuitive interface with Bootstrap 5
- **Interactive Components**: Hover effects, smooth transitions
- **Search & Filter**: Advanced product search with multiple filters
- **Dashboard**: Comprehensive analytics and management tools
- **Real-time Updates**: Live order status and notifications

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for secure password storage
- **Input Validation**: Comprehensive validation on all inputs
- **Role-based Access**: Farmers and consumers have different permissions
- **CORS Protection**: Cross-origin resource sharing protection

## 📊 Database Schema

### User Model
- Personal information (name, email, phone, location)
- User type (farmer/consumer)
- Farm details (for farmers)
- Ratings and reviews

### Product Model
- Product details (name, description, category, price)
- Inventory management (stock, availability)
- Farmer reference
- Images and tags
- Ratings and reviews

### Order Model
- Order details (items, total amount)
- Consumer and farmer references
- Order status tracking
- Payment information
- Delivery details
- Reviews and ratings

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build the frontend: `cd client && npm run build`
2. Deploy the `dist` folder to your hosting platform

### Backend (Heroku/Railway)
1. Set environment variables
2. Deploy the server directory
3. Ensure MongoDB is accessible (MongoDB Atlas recommended)

### Environment Variables for Production
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/farmdirect
JWT_SECRET=your_production_jwt_secret
NODE_ENV=production
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and questions, please contact:
- Email: info@farmdirect.com
- Phone: +1 (555) 123-4567

## 🌱 Future Enhancements

- **Mobile App**: React Native mobile application
- **Payment Gateway**: Integration with payment processors
- **Real-time Chat**: Direct messaging between farmers and consumers
- **Delivery Tracking**: GPS-based delivery tracking
- **Analytics Dashboard**: Advanced analytics for farmers
- **Multi-language Support**: Support for multiple languages
- **Email Notifications**: Automated email notifications
- **Social Features**: Community features and forums

---

**FarmDirect** - Connecting Farms to Tables, One Direct Sale at a Time! 🌾🥬🍎
