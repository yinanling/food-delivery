export type UserPublic = {
  id: number;
  username: string;
  nickname: string;
  phone: string;
  createdAt: number;
};

export type UserRecord = UserPublic & {
  passwordHash: string;
};

export type Restaurant = {
  id: number;
  slug: string;
  name: string;
  cuisine: string;
  slogan: string;
  rating: number;
  monthlySales: number;
  deliveryFeeFen: number;
  deliveryMinutes: number;
  minOrderFen: number;
  address: string;
  emoji: string;
  accent: string;
};

export type Dish = {
  id: number;
  restaurantId: number;
  name: string;
  category: string;
  priceFen: number;
  description: string;
  emoji: string;
  spicy: number;
  soldCount: number;
};

export type DishWithRestaurant = Dish & {
  restaurantName: string;
  restaurantSlug: string;
  restaurantEmoji: string;
  cuisine: string;
};

export type CartLine = {
  dishId: number;
  name: string;
  emoji: string;
  category: string;
  priceFen: number;
  quantity: number;
  restaurantId: number;
  restaurantName: string;
  restaurantSlug: string;
  restaurantEmoji: string;
  deliveryFeeFen: number;
  minOrderFen: number;
  deliveryMinutes: number;
};

export type OrderRecord = {
  id: number;
  userId: number;
  restaurantId: number;
  restaurantName: string;
  contactName: string;
  phone: string;
  address: string;
  note: string;
  subtotalFen: number;
  deliveryFeeFen: number;
  totalFen: number;
  status: string;
  createdAt: number;
};

export type OrderItem = {
  id: number;
  orderId: number;
  dishId: number;
  dishName: string;
  unitPriceFen: number;
  quantity: number;
};

export type OrderWithItems = OrderRecord & {
  items: OrderItem[];
};
