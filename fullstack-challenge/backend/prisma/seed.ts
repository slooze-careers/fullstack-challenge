// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Clean up existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.paymentMethod.deleteMany();
  await prisma.menuItem.deleteMany();
  await prisma.restaurant.deleteMany();
  await prisma.user.deleteMany();

  // Create admin user
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@slooze.com',
      password: await bcrypt.hash('admin123', 10),
      firstName: 'Nick',
      lastName: 'Fury',
      role: 'ADMIN',
      country: 'INDIA',
    },
  });

  // Create manager users
  const managerIndia = await prisma.user.create({
    data: {
      email: 'captain.marvel@slooze.com',
      password: await bcrypt.hash('manager123', 10),
      firstName: 'Captain',
      lastName: 'Marvel',
      role: 'MANAGER',
      country: 'INDIA',
    },
  });

  const managerAmerica = await prisma.user.create({
    data: {
      email: 'captain.america@slooze.com',
      password: await bcrypt.hash('manager123', 10),
      firstName: 'Captain',
      lastName: 'America',
      role: 'MANAGER',
      country: 'AMERICA',
    },
  });

  // Create member users
  const memberIndia1 = await prisma.user.create({
    data: {
      email: 'thanos@slooze.com',
      password: await bcrypt.hash('member123', 10),
      firstName: 'Thanos',
      lastName: 'Member',
      role: 'MEMBER',
      country: 'INDIA',
    },
  });

  const memberIndia2 = await prisma.user.create({
    data: {
      email: 'thor@slooze.com',
      password: await bcrypt.hash('member123', 10),
      firstName: 'Thor',
      lastName: 'Member',
      role: 'MEMBER',
      country: 'INDIA',
    },
  });

  const memberAmerica = await prisma.user.create({
    data: {
      email: 'travis@slooze.com',
      password: await bcrypt.hash('member123', 10),
      firstName: 'Travis',
      lastName: 'Member',
      role: 'MEMBER',
      country: 'AMERICA',
    },
  });

  // Create restaurants for India
  const restaurantIndia1 = await prisma.restaurant.create({
    data: {
      name: 'Taj Spice',
      description: 'Authentic Indian cuisine with rich flavors',
      image: 'https://via.placeholder.com/300x200?text=Taj+Spice',
      country: 'INDIA',
      createdById: adminUser.id,
    },
  });

  const restaurantIndia2 = await prisma.restaurant.create({
    data: {
      name: 'Curry House',
      description: 'Traditional North Indian food',
      image: 'https://via.placeholder.com/300x200?text=Curry+House',
      country: 'INDIA',
      createdById: adminUser.id,
    },
  });

  // Create restaurants for America
  const restaurantAmerica1 = await prisma.restaurant.create({
    data: {
      name: 'Burger Paradise',
      description: 'The best burgers in town',
      image: 'https://via.placeholder.com/300x200?text=Burger+Paradise',
      country: 'AMERICA',
      createdById: adminUser.id,
    },
  });

  const restaurantAmerica2 = await prisma.restaurant.create({
    data: {
      name: 'American Grill',
      description: 'Classic American BBQ',
      image: 'https://via.placeholder.com/300x200?text=American+Grill',
      country: 'AMERICA',
      createdById: adminUser.id,
    },
  });

  // Create menu items for India restaurants
  await prisma.menuItem.createMany({
    data: [
      {
        name: 'Butter Chicken',
        description: 'Creamy tomato-based curry with tender chicken',
        price: 350,
        image: 'https://via.placeholder.com/200x150?text=Butter+Chicken',
        restaurantId: restaurantIndia1.id,
      },
      {
        name: 'Paneer Tikka',
        description: 'Grilled cottage cheese with spices',
        price: 280,
        image: 'https://via.placeholder.com/200x150?text=Paneer+Tikka',
        restaurantId: restaurantIndia1.id,
      },
      {
        name: 'Biryani',
        description: 'Fragrant rice with meat and spices',
        price: 320,
        image: 'https://via.placeholder.com/200x150?text=Biryani',
        restaurantId: restaurantIndia2.id,
      },
      {
        name: 'Dal Makhani',
        description: 'Creamy lentil curry',
        price: 250,
        image: 'https://via.placeholder.com/200x150?text=Dal+Makhani',
        restaurantId: restaurantIndia2.id,
      },
    ],
  });

  // Create menu items for America restaurants
  await prisma.menuItem.createMany({
    data: [
      {
        name: 'Classic Burger',
        description: 'Juicy beef patty with cheese and vegetables',
        price: 12,
        image: 'https://via.placeholder.com/200x150?text=Classic+Burger',
        restaurantId: restaurantAmerica1.id,
      },
      {
        name: 'Cheese Fries',
        description: 'Crispy fries with melted cheese',
        price: 8,
        image: 'https://via.placeholder.com/200x150?text=Cheese+Fries',
        restaurantId: restaurantAmerica1.id,
      },
      {
        name: 'BBQ Ribs',
        description: 'Slow-cooked ribs with BBQ sauce',
        price: 18,
        image: 'https://via.placeholder.com/200x150?text=BBQ+Ribs',
        restaurantId: restaurantAmerica2.id,
      },
      {
        name: 'Grilled Steak',
        description: 'Premium beef steak',
        price: 22,
        image: 'https://via.placeholder.com/200x150?text=Grilled+Steak',
        restaurantId: restaurantAmerica2.id,
      },
    ],
  });

  // Create payment methods
  await prisma.paymentMethod.createMany({
    data: [
      {
        userId: adminUser.id,
        cardNumber: '1234567812345678',
        cardHolder: 'Nick Fury',
        expiryDate: '12/25',
        cvv: '123',
        isDefault: true,
      },
      {
        userId: memberIndia1.id,
        cardNumber: '9876543210123456',
        cardHolder: 'Thanos Member',
        expiryDate: '05/26',
        cvv: '456',
        isDefault: true,
      },
    ],
  });

  console.log('Seed data created successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
