import { db } from './db';
import { categories, menuItems } from '@shared/schema';

async function seed() {
  console.log('Seeding database...');

  try {
    // Seed categories
    const categoryData = [
      {
        name: 'Burgers',
        description: 'Juicy burgers with fresh ingredients',
        imageUrl: '/assets/generated_images/Category_burgers_image_f8de047e.png',
        displayOrder: 1,
      },
      {
        name: 'Pizza',
        description: 'Hot and delicious pizzas',
        imageUrl: '/assets/generated_images/Category_pizza_image_e57e7f8c.png',
        displayOrder: 2,
      },
      {
        name: 'Sides',
        description: 'Perfect sides to complete your meal',
        imageUrl: '/assets/generated_images/Category_sides_image_e29c4214.png',
        displayOrder: 3,
      },
      {
        name: 'Drinks',
        description: 'Refreshing beverages',
        imageUrl: '/assets/generated_images/Category_drinks_image_2f72ca96.png',
        displayOrder: 4,
      },
    ];

    const insertedCategories = await db.insert(categories).values(categoryData).returning();
    console.log(`Seeded ${insertedCategories.length} categories`);

    // Get category IDs
    const burgersCategory = insertedCategories.find((c) => c.name === 'Burgers')!;
    const pizzaCategory = insertedCategories.find((c) => c.name === 'Pizza')!;
    const sidesCategory = insertedCategories.find((c) => c.name === 'Sides')!;
    const drinksCategory = insertedCategories.find((c) => c.name === 'Drinks')!;

    // Seed menu items
    const menuItemData = [
      // Burgers
      {
        categoryId: burgersCategory.id,
        name: 'Classic Cheeseburger',
        description: 'Juicy beef patty with melted cheese, lettuce, tomato, and our special sauce',
        price: '8.99',
        imageUrl: '/assets/generated_images/Classic_burger_menu_item_9838d3b6.png',
        isAvailable: 1,
        isPopular: 1,
        dietaryInfo: [],
      },
      {
        categoryId: burgersCategory.id,
        name: 'Double Bacon Burger',
        description: 'Two beef patties, crispy bacon, double cheese, and BBQ sauce',
        price: '12.99',
        imageUrl: '/assets/generated_images/Classic_burger_menu_item_9838d3b6.png',
        isAvailable: 1,
        isPopular: 1,
        dietaryInfo: [],
      },
      {
        categoryId: burgersCategory.id,
        name: 'Veggie Burger',
        description: 'Plant-based patty with fresh vegetables and special sauce',
        price: '9.99',
        imageUrl: '/assets/generated_images/Classic_burger_menu_item_9838d3b6.png',
        isAvailable: 1,
        isPopular: 0,
        dietaryInfo: ['vegetarian'],
      },
      // Pizza
      {
        categoryId: pizzaCategory.id,
        name: 'Pepperoni Pizza',
        description: 'Classic pepperoni with mozzarella cheese and tomato sauce',
        price: '14.99',
        imageUrl: '/assets/generated_images/Supreme_pizza_menu_item_7eae3c7a.png',
        isAvailable: 1,
        isPopular: 1,
        dietaryInfo: [],
      },
      {
        categoryId: pizzaCategory.id,
        name: 'Supreme Pizza',
        description: 'Loaded with pepperoni, sausage, peppers, mushrooms, and onions',
        price: '16.99',
        imageUrl: '/assets/generated_images/Supreme_pizza_menu_item_7eae3c7a.png',
        isAvailable: 1,
        isPopular: 1,
        dietaryInfo: [],
      },
      {
        categoryId: pizzaCategory.id,
        name: 'Margherita Pizza',
        description: 'Fresh mozzarella, basil, and tomato sauce',
        price: '13.99',
        imageUrl: '/assets/generated_images/Supreme_pizza_menu_item_7eae3c7a.png',
        isAvailable: 1,
        isPopular: 0,
        dietaryInfo: ['vegetarian'],
      },
      // Sides
      {
        categoryId: sidesCategory.id,
        name: 'French Fries',
        description: 'Crispy golden fries with sea salt',
        price: '3.99',
        imageUrl: '/assets/generated_images/Category_sides_image_e29c4214.png',
        isAvailable: 1,
        isPopular: 1,
        dietaryInfo: ['vegetarian'],
      },
      {
        categoryId: sidesCategory.id,
        name: 'Chicken Tenders',
        description: 'Crispy fried chicken tenders with your choice of sauce',
        price: '7.99',
        imageUrl: '/assets/generated_images/Chicken_tenders_menu_item_4f212b86.png',
        isAvailable: 1,
        isPopular: 1,
        dietaryInfo: [],
      },
      {
        categoryId: sidesCategory.id,
        name: 'Onion Rings',
        description: 'Crispy battered onion rings',
        price: '4.99',
        imageUrl: '/assets/generated_images/Category_sides_image_e29c4214.png',
        isAvailable: 1,
        isPopular: 0,
        dietaryInfo: ['vegetarian'],
      },
      // Drinks
      {
        categoryId: drinksCategory.id,
        name: 'Coca-Cola',
        description: 'Classic Coca-Cola (16oz)',
        price: '2.49',
        imageUrl: '/assets/generated_images/Category_drinks_image_2f72ca96.png',
        isAvailable: 1,
        isPopular: 1,
        dietaryInfo: [],
      },
      {
        categoryId: drinksCategory.id,
        name: 'Chocolate Milkshake',
        description: 'Rich and creamy chocolate milkshake',
        price: '4.99',
        imageUrl: '/assets/generated_images/Dessert_menu_item_c9f1b119.png',
        isAvailable: 1,
        isPopular: 1,
        dietaryInfo: [],
      },
      {
        categoryId: drinksCategory.id,
        name: 'Iced Tea',
        description: 'Freshly brewed iced tea (16oz)',
        price: '2.49',
        imageUrl: '/assets/generated_images/Category_drinks_image_2f72ca96.png',
        isAvailable: 1,
        isPopular: 0,
        dietaryInfo: [],
      },
    ];

    const insertedMenuItems = await db.insert(menuItems).values(menuItemData).returning();
    console.log(`Seeded ${insertedMenuItems.length} menu items`);

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

seed();
