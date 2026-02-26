# 🚀 Quick Start Guide

## 5-Minute Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Database
Create `.env` file in root directory:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=ecommerce_db

JWT_SECRET=your_super_secret_key_here

PORT=3000
NODE_ENV=development
```

### Step 3: Start Development Server
```bash
npm run start:dev
```

**Output:**
```
[NestFactory] Starting Nest application...
Server running on port 3000
Swagger documentation available at /api/docs
```

### Step 4: Access the Application

| Resource | URL |
|----------|-----|
| 📚 API Documentation | http://localhost:3000/api/docs |
| 🌐 API Base | http://localhost:3000 |
| 🔑 Login | `POST /auth/login` |
| 📝 Register | `POST /auth/register` |

## Quick API Examples

### 1. Register a User
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "role": "customer"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

**Copy the `access` token from response**

### 3. Browse Products (No Auth Needed)
```bash
curl http://localhost:3000/products
```

### 4. Create a Product (Admin/Manager Only)
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "Laptop",
    "description": "Gaming Laptop",
    "price": 999.99,
    "stock": 50,
    "category": "electronics"
  }'
```

## Available Roles

| Role | Permissions |
|------|------------|
| **customer** | Browse products, cart, orders, payments |
| **user** | Standard user operations |
| **manager** | Manage products, orders, inventory |
| **admin** | Full system access |

## Key Endpoints

### Authentication
- `POST /auth/register` - Create account
- `POST /auth/login` - Get JWT token

### Products (Public Read, Admin/Manager Write)
- `GET /products` - Browse all products
- `POST /products` - Create product (Admin, Manager)
- `PATCH /products/:id` - Update product (Admin, Manager)
- `DELETE /products/:id` - Delete product (Admin only)

### Orders (Protected)
- `POST /orders` - Place order (Authenticated)
- `GET /orders` - View all orders (Admin, Manager)
- `GET /orders/:id` - View order details (Authenticated)

### Other Endpoints
- Carts, Inventory, Payments, Audit Logs
- See documentation at `/api/docs`

## Test in Swagger UI

1. Go to http://localhost:3000/api/docs
2. Click "Authorize" button in top right
3. Enter: `Bearer YOUR_TOKEN_HERE`
4. Try any protected endpoint

## Troubleshooting

### "Cannot connect to database"
- Verify PostgreSQL is running
- Check DB credentials in `.env`

### "Unauthorized" error
- Ensure Bearer token is valid
- Token expires after 24 hours (re-login)
- Check token format: `Bearer <token>`

### "Forbidden" error
- Your user role lacks permission
- Register with different role or use admin account

### Swagger documentation not loading
- Server might not be running
- Check: http://localhost:3000/api/docs

## Documentation Resources

| Document | Purpose |
|----------|---------|
| `SETUP_GUIDE.md` | Complete installation & configuration |
| `RBAC_GUIDE.md` | Role-based access control details |
| `API_TESTING_GUIDE.md` | API testing with examples |
| `IMPLEMENTATION_SUMMARY.md` | Complete feature list |

## Next Steps

1. ✅ Application running
2. ✅ API documented in Swagger
3. ✅ Role-based access working
4. 📱 Build your frontend
5. 🚀 Deploy to production

## Common Maintenance Commands

```bash
# Development
npm run start:dev    # Start with auto-reload
npm run lint         # Check code quality
npm run format       # Auto-format code

# Testing
npm run test         # Run unit tests
npm run test:e2e     # Run integration tests
npm run test:cov     # Coverage report

# Production
npm run build        # Create production build
npm run start:prod   # Run production build
```

## API Response Example

**Success Response (200)**
```json
{
  "statusCode": 200,
  "data": { "id": 1, "name": "Product", ... },
  "message": "Success"
}
```

**Error Response (403)**
```json
{
  "statusCode": 403,
  "message": "You do not have permission to access this resource",
  "error": "Forbidden"
}
```

## Need Help?

- 📚 Check documentation files
- 🔍 Review Swagger API docs at `/api/docs`
- 💡 See `API_TESTING_GUIDE.md` for examples
- 🛠️ Check server logs for error details

---

**Happy Hacking! 🎉**

Your e-commerce API is ready to use.
