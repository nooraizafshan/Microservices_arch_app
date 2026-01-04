# Microservices E-Commerce Frontend

This is the frontend application for the microservices e-commerce platform. It's built with Next.js and integrates with the API Gateway to communicate with all microservices.

## Features

- 🛍️ **Product Browsing** - Browse and search products
- 🛒 **Shopping Cart** - Add items to cart, manage quantities
- 📦 **Order Management** - Place orders and track order history
- 👤 **User Authentication** - Register and login
- 👨‍💼 **Admin Dashboard** - Manage orders and view statistics
- 🏪 **Seller Dashboard** - Manage products and orders

## Tech Stack

- **Next.js 15** - React framework
- **React 19** - UI library
- **Tailwind CSS** - Styling
- **React Hot Toast** - Notifications

## Getting Started

### Prerequisites

- Node.js 18+ installed
- API Gateway and all microservices running (see main README)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```env
NEXT_PUBLIC_API_GATEWAY_URL=http://localhost:3000
NEXT_PUBLIC_CURRENCY=₹
```

3. Run the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3001`

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── app/                    # Next.js app directory
│   ├── admin/             # Admin pages
│   ├── seller/            # Seller pages
│   ├── product/           # Product detail pages
│   ├── cart/              # Cart page
│   ├── checkout/          # Checkout page
│   ├── login/             # User login
│   ├── register/          # User registration
│   └── my-orders/         # Order history
├── components/            # Reusable components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   └── ...
├── context/              # React context
│   └── AppContext.jsx     # Main app context
├── lib/                   # Utility functions
│   └── api.js            # API Gateway integration
└── assets/               # Static assets
```

## API Integration

All API calls go through the API Gateway. The frontend uses the `lib/api.js` utility functions to communicate with microservices:

- **Product Service** - Product CRUD operations
- **Cart Service** - Shopping cart management
- **Order Service** - Order creation and tracking
- **User Service** - Authentication and user management
- **Admin Service** - Admin operations
- **Seller Service** - Seller operations

## Authentication

### User Authentication
- Register at `/register`
- Login at `/login`
- JWT token stored in localStorage

### Admin Authentication
- Login at `/admin/login`
- Default credentials: `admin` / `admin123`
- Admin token stored separately

### Seller Authentication
- Login at `/seller/login`
- Default credentials: `seller` / `seller123`
- Seller token stored separately

## Environment Variables

- `NEXT_PUBLIC_API_GATEWAY_URL` - API Gateway URL (default: http://localhost:3000)
- `NEXT_PUBLIC_CURRENCY` - Currency symbol (default: ₹)

## Docker

Build and run with Docker:

```bash
docker build -t microservices-ecom-frontend .
docker run -p 3001:3001 microservices-ecom-frontend
```

## Development

### Running Locally

1. Make sure all microservices are running
2. Start the frontend: `npm run dev`
3. Open `http://localhost:3001`

### Testing

Test the integration:
1. Register a new user
2. Browse products
3. Add items to cart
4. Place an order
5. View order history

## Notes

- The frontend runs on port 3001 to avoid conflicts with the API Gateway (port 3000)
- All API calls are made to the API Gateway, which routes to appropriate services
- Authentication tokens are stored in localStorage
- Cart data is managed by the Cart Service (Redis-based)

## Troubleshooting

### CORS Issues
- Ensure API Gateway has CORS enabled
- Check that `NEXT_PUBLIC_API_GATEWAY_URL` is correct

### Authentication Issues
- Clear localStorage and try logging in again
- Check that tokens are being stored correctly

### API Connection Issues
- Verify API Gateway is running on port 3000
- Check that all microservices are running
- Test API Gateway health endpoint: `http://localhost:3000/health`

