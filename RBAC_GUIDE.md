# E-Commerce API - Role-Based Access Control (RBAC) Guide

## Overview
This guide explains the role-based access control system implemented in the e-commerce API. The system uses JWT tokens with role information to control access to protected endpoints.

## User Roles

### 1. Admin (`admin`)
- **Full System Access** - Complete control over all resources
- **Permissions**:
  - Create, read, update, delete products
  - Create, read, update, delete orders
  - Create, read, update, delete inventory
  - Process and manage payments
  - View and manage audit logs
  - Manage user roles and permissions

### 2. Manager (`manager`)
- **Operational Management** - Manage day-to-day operations
- **Permissions**:
  - Create, read, update, delete products
  - Read, update, delete orders (cannot create unauthorized orders)
  - Create, read, update, delete inventory
  - Read and update payments (limited)
  - View audit logs
  - Cannot manage system-wide settings or user roles

### 3. User (`user`)
- **Standard Access** - Limited to basic operations
- **Permissions**:
  - Read products and inventory (public endpoints)
  - Create and manage own carts
  - Create and view own orders
  - View own payments

### 4. Customer (`customer`)
- **Consumer Access** - Minimal operational access
- **Permissions**:
  - Browse products and inventory
  - Create and manage shopping cart
  - Place and track orders
  - Process payments for own orders
  - View own order history

## API Endpoint Access Control

### Public Endpoints (No Authentication Required)
```
GET  /products           - List all products
GET  /products/:id       - Get product details
GET  /inventory          - List inventory items
GET  /inventory/:id      - Get inventory details
```

### Public Authentication Endpoints
```
POST /auth/register      - Register new user
POST /auth/login         - Login and receive JWT token
```

### Protected Endpoints by Role

#### Products Management
| Endpoint | Method | Admin | Manager | User | Customer |
|----------|--------|-------|---------|------|----------|
| /products | POST | ✅ | ✅ | ❌ | ❌ |
| /products/:id | PATCH | ✅ | ✅ | ❌ | ❌ |
| /products/:id | DELETE | ✅ | ❌ | ❌ | ❌ |

#### Orders Management
| Endpoint | Method | Admin | Manager | User | Customer |
|----------|--------|-------|---------|------|----------|
| /orders | GET | ✅ | ✅ | ❌ | ❌ |
| /orders | POST | ✅ | ✅ | ✅ | ✅ |
| /orders/:id | GET | ✅ | ✅ | ✅ | ✅ |
| /orders/:id | PATCH | ✅ | ✅ | ❌ | ❌ |
| /orders/:id | DELETE | ✅ | ✅ | ❌ | ❌ |

#### Carts Management
| Endpoint | Method | Admin | Manager | User | Customer |
|----------|--------|-------|---------|------|----------|
| /carts | GET | ✅ | ✅ | ❌ | ❌ |
| /carts | POST | ✅ | ✅ | ✅ | ✅ |
| /carts/:id | GET | ✅ | ✅ | ✅ | ✅ |
| /carts/:id | PATCH | ✅ | ✅ | ✅ | ✅ |
| /carts/:id | DELETE | ✅ | ✅ | ✅ | ✅ |

#### Inventory Management
| Endpoint | Method | Admin | Manager | User | Customer |
|----------|--------|-------|---------|------|----------|
| /inventory | POST | ✅ | ✅ | ❌ | ❌ |
| /inventory/:id | PATCH | ✅ | ✅ | ❌ | ❌ |
| /inventory/:id | DELETE | ✅ | ✅ | ❌ | ❌ |

#### Payments Management
| Endpoint | Method | Admin | Manager | User | Customer |
|----------|--------|-------|---------|------|----------|
| /payments | GET | ✅ | ✅ | ❌ | ❌ |
| /payments | POST | ✅ | ✅ | ✅ | ✅ |
| /payments/:id | GET | ✅ | ✅ | ✅ | ✅ |
| /payments/:id | PATCH | ✅ | ✅ | ❌ | ❌ |
| /payments/:id | DELETE | ✅ | ✅ | ❌ | ❌ |

#### Audit Logs (Admin/Manager Only)
| Endpoint | Method | Admin | Manager | User | Customer |
|----------|--------|-------|---------|------|----------|
| /audit-logs | GET | ✅ | ✅ | ❌ | ❌ |
| /audit-logs | POST | ✅ | ❌ | ❌ | ❌ |
| /audit-logs/:id | GET | ✅ | ✅ | ❌ | ❌ |
| /audit-logs/:id | PATCH | ✅ | ❌ | ❌ | ❌ |
| /audit-logs/:id | DELETE | ✅ | ❌ | ❌ | ❌ |

## Authentication Flow

### 1. User Registration
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "role": "customer"
  }'
```

**Response:**
```json
{
  "Message": "User registered successfully",
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "User": {
    "id": "uuid-123",
    "email": "user@example.com",
    "role": "customer"
  }
}
```

### 2. User Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "Message": "Login successful",
  "access": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "uuid-123",
    "email": "user@example.com",
    "role": "customer"
  }
}
```

### 3. Using JWT Token in Requests

Add the Authorization header with the Bearer token:

```bash
curl -X GET http://localhost:3000/orders \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
```

## JWT Token Structure

The JWT token contains the following payload:
```json
{
  "sub": "user-uuid-123",
  "email": "user@example.com",
  "role": "customer",
  "iat": 1704067200,
  "exp": 1704153600
}
```

- **sub**: User ID (subject)
- **email**: User email
- **role**: User role (admin, manager, user, customer)
- **iat**: Issued at timestamp
- **exp**: Expiration timestamp (expires in 24 hours)

## Error Responses

### 401 Unauthorized
Returned when:
- No JWT token provided
- JWT token is invalid or expired
- User not found

```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

### 403 Forbidden
Returned when:
- User role doesn't have permission for the endpoint

```json
{
  "statusCode": 403,
  "message": "You do not have permission to access this resource"
}
```

## Implementation Details

### Guards
The application uses two guards for route protection:

1. **JwtAuthGuard** - Validates JWT token
2. **RolesGuard** - Validates user role

Both guards are applied to protected routes:
```typescript
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin', 'manager')
@Delete(':id')
remove(@Param('id') id: string) {
  // Only admin and manager can access
}
```

### Role Constant
Roles are defined in `src/common/constants/roles.ts`:
```typescript
export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  USER = 'user',
  CUSTOMER = 'customer',
}
```

## Best Practices

1. **Token Storage**
   - Store JWT tokens in secure, httpOnly cookies or secure storage
   - Never expose tokens in localStorage or plaintext

2. **Token Expiration**
   - Tokens expire after 24 hours
   - Implement refresh token mechanism for long-lived sessions

3. **Role Assignment**
   - Assign appropriate roles during user registration
   - Regular audit of user roles and permissions
   - Revoke unnecessary permissions

4. **Password Security**
   - Use bcrypt for password hashing (10 rounds)
   - Implement password strength requirements
   - Regular password updates recommended

5. **Audit Logging**
   - All critical operations are logged
   - Audit logs retention: As per organization policy
   - Regular review of audit logs for suspicious activities

## Testing with Swagger

1. Navigate to `http://localhost:3000/api/docs`
2. Register a new user or login to get JWT token
3. Click "Authorize" button
4. Enter: `Bearer <your_jwt_token>`
5. Click "Authorize"
6. Try protected endpoints with appropriate roles

## Security Considerations

1. **Production Environment**
   - Change JWT_SECRET to a long, random value
   - Use HTTPS for all communications
   - Implement rate limiting on authentication endpoints
   - Monitor for suspicious authentication attempts

2. **Database Security**
   - Use strong database passwords
   - Limit database access to necessary services
   - Regular database backups
   - Implement database encryption at rest

3. **API Security**
   - CORS configuration
   - Request rate limiting
   - Input validation (already implemented)
   - SQL injection prevention (using TypeORM ORM)

## Troubleshooting

### Issue: "Forbidden - insufficient permissions"
**Solution**: Check user role matches endpoint requirements

### Issue: "Invalid Username or password"
**Solution**: Verify email and password are correct

### Issue: Token expired
**Solution**: Re-login to get a new token

### Issue: Cannot access protected endpoint
**Solution**: Ensure Bearer token is included in Authorization header with proper format
