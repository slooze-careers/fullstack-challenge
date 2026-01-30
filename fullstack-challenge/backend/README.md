# Food Ordering Backend

A NestJS GraphQL backend for a food ordering application with role-based access control.

## Features

- 🔐 JWT-based Authentication
- 👥 Role-Based Access Control (RBAC)
- 🌍 Country-Based Access Control (Bonus Re-BAC)
- 🍽️ Restaurant Management
- 📋 Order Management
- 💳 Payment Method Management
- 📊 GraphQL API

## Tech Stack

- **Framework**: NestJS
- **API**: GraphQL with Apollo Server
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT + Passport
- **Language**: TypeScript

## Setup Instructions

### Prerequisites

- Node.js 16+ 
- PostgreSQL 12+
- npm or yarn

### Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Set up environment variables**:
```bash
cp .env.example .env
# Edit .env with your PostgreSQL credentials
```

3. **Run Prisma migrations**:
```bash
npm run prisma:migrate
```

4. **Seed sample data** (optional):
```bash
npm run prisma:seed
```

5. **Start the development server**:
```bash
npm run start:dev
```

The GraphQL server will be available at: `http://localhost:4000/graphql`

## Project Structure

```
src/
├── common/
│   ├── decorators/      # Custom decorators
│   ├── guards/          # Authorization guards
│   ├── services/        # Shared services
│   └── strategies/      # Authentication strategies
├── modules/
│   ├── auth/            # Authentication module
│   ├── restaurant/      # Restaurant module
│   ├── order/           # Order management module
│   ├── payment/         # Payment methods module
│   └── app/             # Main app module
└── main.ts              # Application entry point
```

## Database Schema

### Users
- Role: ADMIN, MANAGER, MEMBER
- Country: INDIA, AMERICA
- Payment methods: Multiple cards per user

### Restaurants
- Associated with a country
- Multiple menu items

### Orders
- Associated with restaurant and user
- Multiple order items (food items)
- Payment method (optional)
- Status: PENDING, CONFIRMED, DELIVERED, CANCELLED

### Payment Methods
- Securely store card details
- Multiple payment methods per user
- Default payment method

## GraphQL API Examples

### Authentication

**Login**:
```graphql
mutation {
  login(input: {
    email: "admin@slooze.com"
    password: "admin123"
  }) {
    access_token
    user {
      id
      email
      role
      country
    }
  }
}
```

**Register**:
```graphql
mutation {
  register(input: {
    email: "newuser@example.com"
    password: "password123"
    firstName: "John"
    lastName: "Doe"
    country: "INDIA"
  }) {
    access_token
    user {
      id
      email
      role
    }
  }
}
```

### Restaurants

**View Restaurants**:
```graphql
query {
  restaurants(country: INDIA) {
    id
    name
    description
    country
    menuItems {
      id
      name
      price
    }
  }
}
```

### Orders

**Create Order**:
```graphql
mutation {
  createOrder(input: {
    restaurantId: "rest_123"
    items: [
      { menuItemId: "item_1", quantity: 2 }
      { menuItemId: "item_2", quantity: 1 }
    ]
  }) {
    id
    totalAmount
    status
  }
}
```

**Place Order** (Checkout):
```graphql
mutation {
  placeOrder(
    orderId: "order_123"
    paymentMethodId: "pay_123"
  ) {
    id
    status
  }
}
```

**Cancel Order**:
```graphql
mutation {
  cancelOrder(orderId: "order_123") {
    id
    status
  }
}
```

### Payment Methods

**Create Payment Method**:
```graphql
mutation {
  createPaymentMethod(input: {
    cardNumber: "4111111111111111"
    cardHolder: "John Doe"
    expiryDate: "12/25"
    cvv: "123"
    isDefault: true
  }) {
    id
    cardNumber
  }
}
```

## Role Permissions

| Feature | Admin | Manager | Member |
|---------|-------|---------|--------|
| View Restaurants | ✅ | ✅ | ✅ |
| Create Order | ✅ | ✅ | ✅ |
| Place Order (Checkout) | ✅ | ✅ | ❌ |
| Cancel Order | ✅ | ✅ | ❌ |
| Manage Payment Methods | ✅ | ❌ | ❌ |

## Country-Based Access (Re-BAC)

- **Admins**: Can access all countries
- **Managers & Members**: Can only access restaurants and orders from their assigned country
- Example: An India-based manager cannot view or place orders from American restaurants

## Sample Test Credentials

| Email | Password | Role | Country |
|-------|----------|------|---------|
| admin@slooze.com | admin123 | ADMIN | INDIA |
| captain.marvel@slooze.com | manager123 | MANAGER | INDIA |
| captain.america@slooze.com | manager123 | MANAGER | AMERICA |
| thanos@slooze.com | member123 | MEMBER | INDIA |
| travis@slooze.com | member123 | MEMBER | AMERICA |

## Available Scripts

```bash
# Development
npm run start:dev       # Start with watch mode

# Production
npm run build          # Build the project
npm run start:prod     # Start production build

# Database
npm run prisma:migrate # Run migrations
npm run prisma:push    # Push schema to DB
npm run prisma:studio  # Open Prisma Studio
npm run prisma:seed    # Seed sample data
```

## Deployment

The backend is ready to be deployed on platforms like:
- Heroku
- Railway
- Render
- AWS, GCP, or Azure

Ensure environment variables are properly set in your deployment platform.

## Security Considerations

⚠️ **Production Checklist**:
- Change JWT_SECRET to a strong random key
- Use HTTPS only
- Enable CORS for your frontend domain
- Add rate limiting
- Validate and sanitize all inputs
- Use environment variables for sensitive data
- Implement SQL injection protection (Prisma handles this)
- Add logging and monitoring

## Contributing

Feel free to submit issues and enhancement requests!

## License

All Rights Reserved - Slooze © 2024
