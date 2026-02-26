# E-Commerce API - Testing Guide & Examples

## Getting Started

### 1. Start the Application
```bash
npm install
npm run start:dev
```

### 2. Access Swagger Documentation
Open your browser and navigate to: **http://localhost:3000/api/docs**

## User Registration & Authentication

### Register a New Customer
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "customer@example.com",
    "password": "securePassword123",
    "role": "customer"
  }'
```

**Response:**
```json
{
  "Message": "User registered successfully",
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "User": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "customer@example.com",
    "role": "customer"
  }
}
```

### Register Manager User
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "manager@example.com",
    "password": "managerPassword123",
    "role": "manager"
  }'
```

### Register Admin User
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "adminPassword123",
    "role": "admin"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "customer@example.com",
    "password": "securePassword123"
  }'
```

**Response:**
```json
{
  "Message": "Login successful",
  "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "customer@example.com",
    "role": "customer"
  }
}
```

## Products API

### Create a Product (Admin/Manager Only)
**Headers:** `Authorization: Bearer <token>`

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -d '{
    "name": "Gaming Laptop",
    "description": "High-performance gaming laptop with RTX 4080",
    "price": 1999.99,
    "stock": 50,
    "category": "electronics"
  }'
```

**Response (201 Created):**
```json
{
  "id": 1,
  "name": "Gaming Laptop",
  "description": "High-performance gaming laptop with RTX 4080",
  "price": 1999.99,
  "stock": 50,
  "category": "electronics",
  "createdAt": "2024-02-25T10:30:00Z",
  "updatedAt": "2024-02-25T10:30:00Z"
}
```

### Get All Products (Public)
```bash
curl -X GET http://localhost:3000/products
```

### Get Product Details (Public)
```bash
curl -X GET http://localhost:3000/products/1
```

### Update Product (Admin/Manager Only)
```bash
curl -X PATCH http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "price": 1799.99,
    "stock": 45
  }'
```

### Delete Product (Admin Only)
```bash
curl -X DELETE http://localhost:3000/products/1 \
  -H "Authorization: Bearer <token>"
```

## Orders API

### Create Order (Authenticated Users)
```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "productIds": ["1", "2"],
    "totalAmount": 2500.00,
    "shippingAddress": "123 Main St, City, State 12345"
  }'
```

**Response (201 Created):**
```json
{
  "id": 1,
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "productIds": ["1", "2"],
  "totalAmount": 2500.00,
  "status": "pending",
  "shippingAddress": "123 Main St, City, State 12345",
  "createdAt": "2024-02-25T10:35:00Z",
  "updatedAt": "2024-02-25T10:35:00Z"
}
```

### Get Order (Own or Admin/Manager)
```bash
curl -X GET http://localhost:3000/orders/1 \
  -H "Authorization: Bearer <token>"
```

### Get All Orders (Admin/Manager Only)
```bash
curl -X GET http://localhost:3000/orders \
  -H "Authorization: Bearer <token>"
```

**Response:**
```json
[
  {
    "id": 1,
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "productIds": ["1", "2"],
    "totalAmount": 2500.00,
    "status": "pending",
    "shippingAddress": "123 Main St, City, State 12345",
    "createdAt": "2024-02-25T10:35:00Z",
    "updatedAt": "2024-02-25T10:35:00Z"
  }
]
```

### Update Order Status (Admin/Manager Only)
```bash
curl -X PATCH http://localhost:3000/orders/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "status": "processing"
  }'
```

## Cart API

### Create Shopping Cart (Authenticated)
```bash
curl -X POST http://localhost:3000/carts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "productIds": ["1"],
    "status": "active"
  }'
```

### Get Cart (Own or Admin/Manager)
```bash
curl -X GET http://localhost:3000/carts/1 \
  -H "Authorization: Bearer <token>"
```

### Update Cart Items
```bash
curl -X PATCH http://localhost:3000/carts/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "productIds": ["1", "2", "3"]
  }'
```

## Inventory API

### Create Inventory Item (Admin/Manager)
```bash
curl -X POST http://localhost:3000/inventory \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "productId": "1",
    "quantity": 100,
    "minThreshold": 20,
    "warehouseLocation": "Warehouse A - Shelf 5",
    "status": "active"
  }'
```

### Get All Inventory (Public)
```bash
curl -X GET http://localhost:3000/inventory
```

### Update Inventory (Admin/Manager)
```bash
curl -X PATCH http://localhost:3000/inventory/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "quantity": 85
  }'
```

## Payments API

### Create Payment (Authenticated)
```bash
curl -X POST http://localhost:3000/payments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "orderId": "1",
    "amount": 2500.00,
    "paymentMethod": "credit_card",
    "status": "completed",
    "transactionId": "TXN123456789"
  }'
```

### Get Payment
```bash
curl -X GET http://localhost:3000/payments/1 \
  -H "Authorization: Bearer <token>"
```

### Get All Payments (Admin/Manager)
```bash
curl -X GET http://localhost:3000/payments \
  -H "Authorization: Bearer <token>"
```

## Audit Logs API

### View Audit Logs (Admin/Manager Only)
```bash
curl -X GET http://localhost:3000/audit-logs \
  -H "Authorization: Bearer <adminToken>"
```

**Response:**
```json
[
  {
    "id": 1,
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "action": "CREATE",
    "resource": "products",
    "resourceId": "1",
    "description": "Created new product: Gaming Laptop",
    "ipAddress": "192.168.1.100",
    "status": "success",
    "createdAt": "2024-02-25T10:30:00Z"
  }
]
```

## Error Handling Examples

### Missing Authorization Header
```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{"userId": "1"}'
```

**Response (401 Unauthorized):**
```json
{
  "statusCode": 401,
  "message": "Unauthorized",
  "error": "Unauthorized"
}
```

### Insufficient Permissions
```bash
# Customer trying to delete a product
curl -X DELETE http://localhost:3000/products/1 \
  -H "Authorization: Bearer <customerToken>"
```

**Response (403 Forbidden):**
```json
{
  "statusCode": 403,
  "message": "You do not have permission to access this resource",
  "error": "Forbidden"
}
```

### Invalid Credentials
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "wrongPassword"
  }'
```

**Response (401 Unauthorized):**
```json
{
  "statusCode": 401,
  "message": "Invalid Username or password",
  "error": "Unauthorized"
}
```

## Using Postman

1. **Import Collection**
   - Create a new workspace
   - Create a new collection "E-Commerce API"

2. **Setup Variables**
   - Go to Variables tab
   - Add variable: `baseUrl` = `http://localhost:3000`
   - Add variable: `token` = (initially empty)

3. **Create Requests**
   ```
   POST {{baseUrl}}/auth/login
   Body:
   {
     "email": "user@example.com",
     "password": "password123"
   }

   // In Tests tab, save token:
   var jsonData = pm.response.json();
   pm.environment.set("token", jsonData.access);
   ```

4. **Use Token in Subsequent Requests**
   ```
   Authorization: Bearer {{token}}
   ```

## Performance Testing

### Load Testing with Apache Bench
```bash
# Test public endpoint
ab -n 1000 -c 10 http://localhost:3000/products

# Test authenticated endpoint
ab -n 1000 -c 10 -H "Authorization: Bearer <token>" \
  http://localhost:3000/inventory
```

## Testing Checklist

- [ ] User registration with valid data
- [ ] User login with correct credentials
- [ ] JWT token validation on protected routes
- [ ] Role-based access control (403 for insufficient permissions)
- [ ] Create operations with proper validation
- [ ] Read operations returning correct data
- [ ] Update operations modifying data
- [ ] Delete operations removing data
- [ ] Error handling with appropriate status codes
- [ ] Pagination and filtering (if implemented)
- [ ] Request validation (invalid data rejected)
- [ ] API documentation on Swagger accessible

## Tips for Testing

1. **Use Swagger UI**
   - Access `/api/docs` for interactive testing
   - Click "Authorize" to set Bearer token
   - Test endpoints directly from UI

2. **Monitor API Logs**
   - Watch server logs for errors
   - Check database for data persistence

3. **Test with Different Roles**
   - Register users with different roles
   - Test same endpoint with different roles
   - Verify access control works correctly

4. **Token Expiration**
   - Tokens expire after 24 hours
   - Test re-login after expiration
   - Ensure error handling for expired tokens

## Troubleshooting

| Issue | Solution |
|-------|----------|
| 401 Unauthorized | Ensure token is valid and not expired; check Authorization header format |
| 403 Forbidden | Verify user role has permission for the endpoint |
| 404 Not Found | Check resource ID exists in database |
| 500 Internal Error | Check server logs for detailed error message |
| CORS Error | Ensure API is configured for your frontend domain |
