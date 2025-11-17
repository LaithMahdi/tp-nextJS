# TP Next.js - Product Management System

A full-stack web application built with Next.js 15, featuring product management (CRUD operations), user authentication, and data visualization dashboard.

## 🚀 Features

- **Product Management (CRUD)**

  - Create, read, update, and delete products
  - Product listing with detailed views
  - Product editing interface

- **User Authentication**

  - User registration with password hashing (bcryptjs)
  - Login system with JWT authentication
  - Protected routes

- **Dashboard**

  - Product statistics visualization
  - Interactive bar charts using Recharts
  - Real-time data display

- **Modern UI**
  - Responsive design with Tailwind CSS v4
  - Conditional navigation based on authentication
  - Loading states and spinners

## 🛠️ Tech Stack

### Frontend

- **Next.js 15.5.6** - React framework with App Router
- **React 19.1.0** - UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first CSS framework
- **Recharts 3.4.1** - Data visualization library

### Backend

- **Next.js API Routes** - RESTful API endpoints
- **MongoDB** - NoSQL database
- **Mongoose 8.19.1** - MongoDB object modeling

### Authentication & Security

- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT token generation and verification

### Development Tools

- **ESLint** - Code linting
- **Turbopack** - Fast bundler (via Next.js)

## 📋 Prerequisites

- Node.js (v20 or higher recommended)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

## 🔧 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/LaithMahdi/tp-nextJS
   cd tps-nextjs
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:

   ```env
   MONGODB_URI=mongodb://localhost:27017/mydatabase
   JWT_SECRET=your_jwt_secret_key_here
   ```

   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Secret key for JWT token signing (use a strong, random string)

4. **Start MongoDB**

   Make sure MongoDB is running on your local machine or use MongoDB Atlas.

## 🚦 Running the Application

### Development Mode

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## 📁 Project Structure

```
tps-nextjs/
├── src/
│   └── app/
│       ├── api/                    # API routes
│       │   ├── auth/              # Authentication endpoints
│       │   │   ├── login/
│       │   │   └── register/
│       │   └── products/          # Product CRUD endpoints
│       │       └── [id]/
│       ├── components/            # Reusable React components
│       │   ├── ConditionalNavbar.tsx
│       │   ├── LoadingSpinner.tsx
│       │   ├── Navbar.tsx
│       │   └── Navigation.tsx
│       ├── dashboard/             # Dashboard page
│       ├── login/                 # Login page
│       ├── register/              # Registration page
│       ├── products/              # Product pages
│       │   ├── [id]/             # Product detail/edit pages
│       │   └── new/              # Create product page
│       ├── modeleIA/              # AI model page
│       ├── layout.tsx             # Root layout
│       ├── page.tsx               # Home page
│       └── globals.css            # Global styles
├── lib/
│   └── mongodb.ts                 # MongoDB connection utility
├── models/
│   ├── Product.ts                 # Product Mongoose model
│   └── User.ts                    # User Mongoose model
├── public/                        # Static assets
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.js
└── eslint.config.mjs
```

## 🔌 API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user

  ```json
  {
    "email": "user@example.com",
    "password": "securepassword"
  }
  ```

- `POST /api/auth/login` - Login user
  ```json
  {
    "email": "user@example.com",
    "password": "securepassword"
  }
  ```
  Returns: `{ "token": "jwt_token" }`

### Products

- `GET /api/products` - Get all products
- `POST /api/products` - Create a new product
  ```json
  {
    "name": "Product Name",
    "price": 99.99
  }
  ```
- `GET /api/products/[id]` - Get a specific product
- `PUT /api/products/[id]` - Update a product
- `DELETE /api/products/[id]` - Delete a product

## 📊 Data Models

### Product

```typescript
{
  name: string; // Product name (required)
  price: number; // Product price (required)
}
```

### User

```typescript
{
  email: string; // User email (required, unique)
  password: string; // Hashed password (required)
}
```

## 🎨 Key Pages

- **/** - Home page with introduction and quick links
- **/products** - Product listing page
- **/products/new** - Create new product
- **/products/[id]** - View product details
- **/products/[id]/edit** - Edit product
- **/dashboard** - Analytics dashboard with charts
- **/login** - User login
- **/register** - User registration
- **/modeleIA** - AI model interface

## 🔐 Security Features

- Password hashing with bcryptjs (salt rounds: 10)
- JWT-based authentication with 1-day expiration
- Secure HTTP-only approach (implement in production)
- Environment variable protection for sensitive data

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

Ensure you set the environment variables and have a compatible Node.js version.

## 📝 Development Notes

- Uses Next.js 15 App Router architecture
- Turbopack enabled for faster development builds
- TypeScript for type safety across the application
- Mongoose models use singleton pattern to prevent multiple model compilations
- MongoDB connection uses connection pooling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is for educational purposes (TP - Travaux Pratiques).

## 👨‍💻 Author

LaithMahdi

## 🐛 Known Issues

- Ensure MongoDB is running before starting the application
- JWT_SECRET must be set in environment variables for authentication to work

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [Recharts Documentation](https://recharts.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
