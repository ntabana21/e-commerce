# E-Commerce Application - Setup & Deployment Guide

## Overview
A complete e-commerce API built with NestJS, PostgreSQL, and TypeORM with comprehensive Swagger documentation and role-based access control (RBAC).

## Features
✅ **Swagger API Documentation** - Full API docs available at `/api/docs`
✅ **Role-Based Access Control** - Admin, Manager, User, Customer roles
✅ **JWT Authentication** - Secure token-based authentication
✅ **Product Management** - Create, read, update, delete products
✅ **Order Management** - Handle customer orders
✅ **Cart System** - Shopping cart functionality
✅ **Inventory Management** - Track product inventory
✅ **Payment Processing** - Payment handling
✅ **Audit Logging** - System activity tracking

## Tech Stack
- **Runtime**: Node.js
- **Framework**: NestJS 11.x
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **Authentication**: JWT + Passport
- **API Documentation**: Swagger/OpenAPI
- **Validation**: class-validator
- **Hashing**: bcrypt

## Installation

### Prerequisites
- Node.js (v18+)
- PostgreSQL (v12+)
- npm or yarn

### Setup Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   # Database Configuration
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=postgres
   DB_PASSWORD=your_password
   DB_NAME=ecommerce_db

   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_change_this

   # Server Configuration
   PORT=3000
   NODE_ENV=development
   ```

3. **Database Setup**
   ```bash
   # Create PostgreSQL database
   createdb ecommerce_db
   
   # Tables will be automatically created via TypeORM synchronization
   ```

4. **Start Development Server**
   ```bash
   npm run start:dev
   ```

## API Endpoints

### Authentication
- **POST** `/auth/register` - Register new user
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "role": "customer"
  }
  ```

- **POST** `/auth/login` - Login user
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

### Products (Public Read, Admin/Manager Write)
- **GET** `/products` - List all products
- **GET** `/products/:id` - Get product by ID
- **POST** `/products` - Create product (Admin, Manager)
- **PATCH** `/products/:id` - Update product (Admin, Manager)
- **DELETE** `/products/:id` - Delete product (Admin only)

### Orders (Protected)
- **GET** `/orders` - Get all orders (Admin, Manager)
- **GET** `/orders/:id` - Get order by ID (Authenticated)
- **POST** `/orders` - Create order (Authenticated)
- **PATCH** `/orders/:id` - Update order (Admin, Manager)
- **DELETE** `/orders/:id` - Delete order (Admin, Manager)

### Carts (Protected)
- **GET** `/carts` - Get all carts (Admin, Manager)
- **GET** `/carts/:id` - Get cart by ID (Authenticated)
- **POST** `/carts` - Create cart (Authenticated)
- **PATCH** `/carts/:id` - Update cart (Authenticated)
- **DELETE** `/carts/:id` - Delete cart (Authenticated)

### Inventory (Public Read, Admin/Manager Write)
- **GET** `/inventory` - List all inventory items
- **GET** `/inventory/:id` - Get inventory item by ID
- **POST** `/inventory` - Create inventory item (Admin, Manager)
- **PATCH** `/inventory/:id` - Update inventory (Admin, Manager)
- **DELETE** `/inventory/:id` - Delete inventory (Admin, Manager)

### Payments (Protected)
- **POST** `/payments` - Create payment (Authenticated)
- **GET** `/payments` - Get all payments (Admin, Manager)
- **GET** `/payments/:id` - Get payment by ID (Authenticated)
- **PATCH** `/payments/:id` - Update payment (Admin, Manager)
- **DELETE** `/payments/:id` - Delete payment (Admin, Manager)

### Audit Logs (Admin/Manager Only)
- **GET** `/audit-logs` - Get audit logs (Admin, Manager)
- **GET** `/audit-logs/:id` - Get audit log by ID (Admin, Manager)
- **POST** `/audit-logs` - Create audit log (Admin)
- **PATCH** `/audit-logs/:id` - Update audit log (Admin)
- **DELETE** `/audit-logs/:id` - Delete audit log (Admin)

## Role-Based Access Control (RBAC)

### User Roles

| Role | Permissions |
|------|------------|
| **admin** | Full system access - all operations |
| **manager** | Manage products, orders, inventory, view audit logs |
| **user** | Standard user permissions |
| **customer** | Limited access - own carts, orders, payments |

### Protected Routes
All protected routes require:
1. Valid JWT token in `Authorization` header: `Bearer <token>`
2. User role must match endpoint requirements

**Example Request with Authentication:**
```bash
curl -X GET http://localhost:3000/products \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
```

## API Documentation

Access Swagger UI at: **http://localhost:3000/api/docs**

The Swagger interface provides:
- Complete API endpoint documentation
- Request/response examples
- Real-time API testing
- Authentication setup (JWT bearer token)

## Scripts

```bash
# Development
npm run start          # Start server
npm run start:dev     # Start with watch mode
npm run start:debug   # Start with debug mode

# Production
npm run build         # Build application
npm run start:prod    # Run production build

# Code Quality
npm run lint          # Run ESLint
npm run format        # Format code with Prettier

# Testing
npm run test          # Run unit tests
npm run test:watch    # Watch mode testing
npm run test:cov      # Coverage report
npm run test:e2e      # End-to-end tests
```

## Project Structure

```
src/
├── main.ts                 # Application entry point
├── app.module.ts          # Root module
├── auth/                  # Authentication module
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── auth.module.ts
│   ├── decorators/
│   │   └── roles.decorator.ts
│   ├── guards/
│   │   ├── jwt.guard.ts
│   │   └── role.auth.ts
│   ├── strategies/
│   │   └── jwt.strategy.ts
│   └── dto/
│       ├── register.dto.ts
│       └── login.dto.ts
├── products/              # Products module
├── orders/                # Orders module
├── carts/                 # Shopping carts module
├── inventory/             # Inventory module
├── payments/              # Payments module
├── audit_logs/            # Audit logs module
├── user/                  # User module
├── common/                # Common utilities
│   └── constants/
│       └── roles.ts
```

## Security Considerations

1. **JWT Secret** - Change the default JWT secret in production
2. **CORS** - Configure CORS based on frontend domain
3. **Rate Limiting** - Implement rate limiting for production
4. **Input Validation** - All inputs are validated using class-validator
5. **Password Hashing** - Passwords are hashed using bcrypt
6. **Role-Based Guards** - All protected routes have role validation

## Database Schema

The application uses TypeORM with automatic schema synchronization. Key entities:

- **User** - System users with roles
- **Product** - Product catalog
- **Order** - Customer orders
- **Cart** - Shopping carts
- **Inventory** - Product stock tracking
- **Payment** - Payment records
- **AuditLog** - System activity logs

## Deployment

### Docker (Optional)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 3000
CMD ["node", "dist/main.js"]
```

### Environment for Production
```env
DB_HOST=prod-db-server
DB_PORT=5432
DB_USERNAME=prod_user
DB_PASSWORD=strong_password
DB_NAME=ecommerce_prod

JWT_SECRET=your_long_production_secret_key

NODE_ENV=production
PORT=3000
```

## Troubleshooting

### Issue: Database connection failed
- Verify PostgreSQL is running
- Check `.env` file database credentials
- Ensure database exists

### Issue: JWT token invalid
- Token may have expired (default 1 day)
- Check JWT_SECRET matches in `.env`
- Use valid Bearer token format

### Issue: Forbidden access (403)
- Check user role matches endpoint requirements
- Verify token contains correct role
- Ensure authentication header is present

## Contributing
1. Create a feature branch
2. Make your changes
3. Run tests and linting
4. Submit a pull request

## Licensing
UNLICENSED

## Support
For issues and questions, please refer to the [NestJS Documentation](https://docs.nestjs.com)
