# 🍽️ Slooze Food Ordering Platform

##  Backend Status: ✅ Running Successfully

**Backend URL**: http://localhost:4000/graphql  
**Database**: SQLite (ready with seeded data)

### ✅ Completed Backend Features:

1. **Database Setup** - SQLite with Prisma ORM
2. **Authentication** - JWT-based auth with role & country support
3. **GraphQL API** - Fully functional with all queries and mutations
4. **RBAC Implementation** - Role-based access control (Admin, Manager, Member)
5. **Country-Based Access** - Data isolation by country (India/America)
6. **Seeded Test Data** - 5 users, 4 restaurants, 8 menu items, 2 payment methods

### 📝 Test Accounts (Password for all: see below)

| Email | Password | Role | Country |
|-------|----------|------|---------|
| admin@slooze.com | admin123 | ADMIN | INDIA |
| captain.marvel@slooze.com | manager123 | MANAGER | INDIA |
| captain.america@slooze.com | manager123 | MANAGER | AMERICA |
| thanos@slooze.com | member123 | MEMBER | INDIA |
| travis@slooze.com | member123 | MEMBER | AMERICA |

## 🎨 Frontend - In Progress

The frontend is being redesigned with:
- ✅ Modern login page (no exposed credentials)
- ⏳ Beautiful dashboard with role-based UI
- ⏳ Country-based access visualization
- ⏳ Restaurant browsing and ordering
- ⏳ Payment management (Admin only)

## 🚀 Quick Start

### Backend (Already Running ✅)
```bash
cd fullstack-challenge/backend
npm run start:dev
```

### Frontend (Install Dependencies First)
```bash
cd fullstack-challenge/frontend
npm install
npm run dev
```

The frontend will be available at: http://localhost:3000

## 📊 API Capabilities

### Restaurants
- View restaurants (filtered by country for non-admins)
- Create/update/delete (Admin only)

### Orders  
- Create orders with menu items
- Place order with payment (Admin & Manager only)
- Cancel orders (Admin & Manager only)
- View own orders

### Payment Methods
- Add/update payment methods (Admin only)
- View own payment methods

## 🔐 Security Features

1. **JWT Authentication** - Secure token-based auth
2. **Role-Based Guards** - Function-level access control
3. **Country Isolation** - Managers & Members restricted to their country
4. **Admin Privileges** - Full access across all countries

## 📚 API Examples

### Login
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

### View Restaurants (India)
```graphql
query {
  restaurants(country: INDIA) {
    id
    name
    description
    menuItems {
      id
      name
      price
    }
  }
}
```

### Create Order
```graphql
mutation {
  createOrder(input: {
    restaurantId: "clxxx"
    items: [
      { menuItemId: "clyyy", quantity: 2 }
    ]
  }) {
    id
    totalAmount
    status
  }
}
```

## 🎯 Role Permissions Matrix

| Feature | Admin | Manager | Member |
|---------|-------|---------|--------|
| View Restaurants | ✅ All Countries | ✅ Own Country | ✅ Own Country |
| Create Orders | ✅ | ✅ | ✅ |
| Place Orders (Checkout) | ✅ | ✅ | ❌ |
| Cancel Orders | ✅ | ✅ | ❌ |
| Payment Management | ✅ | ❌ | ❌ |

## 🌍 Country-Based Access (Re-BAC)

- **Admin**: Can access and manage all restaurants and orders across both India and America
- **Managers**: Restricted to their assigned country only
  - India Manager: Can only see/manage India restaurants and orders
  - America Manager: Can only see/manage America restaurants and orders
- **Members**: Restricted to their assigned country, with limited permissions

## 📁 Project Structure

```
fullstack-challenge/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   ├── seed.ts            # Sample data
│   │   └── dev.db             # SQLite database
│   ├── src/
│   │   ├── common/            # Guards, services, strategies
│   │   ├── modules/
│   │   │   ├── auth/          # Authentication
│   │   │   ├── restaurant/    # Restaurant management
│   │   │   ├── order/         # Order management
│   │   │   └── payment/       # Payment management
│   │   └── main.ts
│   └── package.json
└── frontend/
    ├── src/
    │   ├── app/               # Next.js pages
    │   ├── lib/               # Apollo Client
    │   └── contexts/          # Auth context
    └── package.json
```

## 🐛 Troubleshooting

### Backend Issues
- **Database not found**: Run `npm run prisma:migrate`
- **No data**: Run `npm run prisma:seed`
- **Port 4000 in use**: Kill the process or change PORT in `.env`

### Frontend Issues
- **Module not found**: Run `npm install`
- **Cannot connect to backend**: Ensure backend is running on port 4000
- **CORS errors**: Backend CORS is configured for localhost:3000

## 🎓 Learning Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [GraphQL Basics](https://graphql.org/learn/)
- [Prisma ORM](https://www.prisma.io/docs/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Apollo Client](https://www.apollographql.com/docs/react/)

## 📝 Notes

- The backend uses SQLite for easy setup (no need for PostgreSQL installation)
- All enums were converted to strings for SQLite compatibility
- JWT tokens are stored in localStorage on the frontend
- The frontend design focuses on modern UI/UX with Tailwind CSS

## 🎉 What Makes This Unique

1. **Country-Based Isolation**: Advanced Re-BAC implementation
2. **Professional Architecture**: Clean separation of concerns
3. **Type-Safe**: Full TypeScript implementation
4. **Modern Stack**: Latest versions of NestJS, Next.js, GraphQL
5. **Production-Ready**: Error handling, validation, security measures

---

© 2026 Slooze. Designed for the fullstack challenge.
