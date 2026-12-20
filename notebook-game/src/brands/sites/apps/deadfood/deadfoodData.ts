/**
 * DeadFood content: restaurants, menus and order history.
 */

export type DeadFoodStatus = 'Preparing' | 'On the way' | 'Delivered';

export interface DeadFoodDish {
  id: string;
  name: string;
  desc: string;
  price: number;
  tag: string;
  gradient: [string, string];
}

export interface DeadFoodRestaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  reviews: number;
  time: string;
  fee: string;
  gradient: [string, string];
  tag: string;
  dishes: DeadFoodDish[];
}

export interface DeadFoodOrder {
  id: string;
  restaurant: string;
  items: string;
  total: string;
  placed: string;
  status: DeadFoodStatus;
}

export const DEAD_FOOD_RESTAURANTS: DeadFoodRestaurant[] = [
  {
    id: 'norte',
    name: 'Norte Kitchen',
    cuisine: 'Brazilian comfort',
    rating: 4.8,
    reviews: 324,
    time: '25–35 min',
    fee: 'R$ 4,90',
    gradient: ['#a16207', '#78350f'],
    tag: 'Hot plates',
    dishes: [
      { id: 'n1', name: 'Night platter', desc: 'Rice, beans, grilled beef, farofa and egg.', price: 32.9, tag: 'Beef', gradient: ['#92400e', '#451a03'] },
      { id: 'n2', name: 'Chicken coxinha (6)', desc: 'Crispy dough, shredded chicken, herb mayo.', price: 18.5, tag: 'Snacks', gradient: ['#d97706', '#92400e'] },
      { id: 'n3', name: 'Cassava fries', desc: 'Golden cassava, house salt, garlic dip.', price: 14.0, tag: 'Side', gradient: ['#ca8a04', '#a16207'] },
    ],
  },
  {
    id: 'rua9',
    name: 'Rua 9 Comida',
    cuisine: 'Street food',
    rating: 4.6,
    reviews: 198,
    time: '20–30 min',
    fee: 'R$ 3,90',
    gradient: ['#b91c1c', '#7f1d1d'],
    tag: 'Street',
    dishes: [
      { id: 'r1', name: 'Smash burger', desc: 'Double patty, cheese, pickles, house sauce.', price: 28.0, tag: 'Burger', gradient: ['#dc2626', '#991b1b'] },
      { id: 'r2', name: 'Loaded fries', desc: 'Fries, cheddar, bacon bits, green onion.', price: 22.0, tag: 'Fries', gradient: ['#ea580c', '#c2410c'] },
      { id: 'r3', name: 'Soda float', desc: 'Cola, vanilla cream, cherry.', price: 12.0, tag: 'Drink', gradient: ['#7c2d12', '#431407'] },
    ],
  },
  {
    id: 'bairro',
    name: 'Bairro Bakery',
    cuisine: 'Bakery & coffee',
    rating: 4.9,
    reviews: 512,
    time: '15–25 min',
    fee: 'Free',
    gradient: ['#c2410c', '#9a3412'],
    tag: 'Fresh',
    dishes: [
      { id: 'b1', name: 'Ham & cheese croissant', desc: 'Buttery croissant, smoked ham, minas cheese.', price: 16.9, tag: 'Pastry', gradient: ['#f59e0b', '#b45309'] },
      { id: 'b2', name: 'Pão de queijo (8)', desc: 'Warm cheese bread, classic mineiro.', price: 13.5, tag: 'Classic', gradient: ['#d97706', '#92400e'] },
      { id: 'b3', name: 'Dark coffee box', desc: 'Two thermos cups, black, no sugar.', price: 11.0, tag: 'Coffee', gradient: ['#57534e', '#292524'] },
    ],
  },
  {
    id: 'after',
    name: 'After Hours Diner',
    cuisine: 'Late night',
    rating: 4.5,
    reviews: 87,
    time: '30–45 min',
    fee: 'R$ 5,90',
    gradient: ['#4f46e5', '#312e81'],
    tag: '24h',
    dishes: [
      { id: 'a1', name: 'Midnight sandwich', desc: 'Grilled chicken, salad, mayo, soft bun.', price: 24.0, tag: 'Sandwich', gradient: ['#6366f1', '#4338ca'] },
      { id: 'a2', name: 'Onion rings', desc: 'Crunchy rings, smoky dip.', price: 17.0, tag: 'Side', gradient: ['#818cf8', '#4f46e5'] },
      { id: 'a3', name: 'Chocolate pie slice', desc: 'Dark chocolate, biscuit base, cream.', price: 15.5, tag: 'Dessert', gradient: ['#44403c', '#1c1917'] },
    ],
  },
];

export const DEAD_FOOD_ORDERS: DeadFoodOrder[] = [
  { id: 'o1', restaurant: 'Norte Kitchen', items: 'Night platter, Cassava fries', total: 'R$ 46,90', placed: '03/14, 01:12', status: 'Delivered' },
  { id: 'o2', restaurant: 'Rua 9 Comida', items: 'Smash burger, Soda float', total: 'R$ 40,00', placed: '03/13, 23:40', status: 'Delivered' },
  { id: 'o3', restaurant: 'Bairro Bakery', items: 'Dark coffee box', total: 'R$ 11,00', placed: '03/12, 22:05', status: 'On the way' },
];

export function formatPrice(value: number): string {
  return `R$ ${value.toFixed(2).replace('.', ',')}`;
}
