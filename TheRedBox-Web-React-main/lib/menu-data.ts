export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  type: 'veg' | 'non-veg';
  image: string;
  spicy: number; // 1-3 scale
}

export const menuItems: MenuItem[] = [
  // Soups
  {
    id: '1',
    name: 'Hot & Sour Soup',
    description: 'Tangy and spicy soup with mushrooms and tofu',
    price: 85,
    category: 'Soups',
    type: 'veg',
    image: 'https://images.unsplash.com/photo-1547592166-7aae4d755744?w=400&h=400&fit=crop',
    spicy: 2
  },
  {
    id: '2',
    name: 'Manchow Soup',
    description: 'Crispy noodles and vegetables in a flavorful broth',
    price: 95,
    category: 'Soups',
    type: 'veg',
    image: 'https://images.unsplash.com/photo-1547521471-5b9a0f99b9d1?w=400&h=400&fit=crop',
    spicy: 2
  },
  {
    id: '3',
    name: 'Chicken Noodle Soup',
    description: 'Tender chicken pieces in aromatic noodle broth',
    price: 110,
    category: 'Soups',
    type: 'non-veg',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cda687?w=400&h=400&fit=crop',
    spicy: 1
  },

  // Starters
  {
    id: '4',
    name: 'Paneer Hakka',
    description: 'Crispy fried paneer with garlic and ginger',
    price: 120,
    category: 'Starters',
    type: 'veg',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=400&fit=crop',
    spicy: 2
  },
  {
    id: '5',
    name: 'Chilli Paneer',
    description: 'Crispy paneer with bell peppers and chilli sauce',
    price: 125,
    category: 'Starters',
    type: 'veg',
    image: 'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=400&h=400&fit=crop',
    spicy: 3
  },
  {
    id: '6',
    name: 'Chicken Chilli',
    description: 'Tender chicken with onions and green peppers',
    price: 135,
    category: 'Starters',
    type: 'non-veg',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop',
    spicy: 3
  },
  {
    id: '7',
    name: 'Spring Rolls',
    description: 'Crispy vegetable-filled rolls with sweet chilli sauce',
    price: 100,
    category: 'Starters',
    type: 'veg',
    image: 'https://images.unsplash.com/photo-1605867736050-3da23b88fb4f?w=400&h=400&fit=crop',
    spicy: 1
  },

  // Momos
  {
    id: '8',
    name: 'Veg Momos',
    description: 'Steamed dumplings filled with fresh vegetables',
    price: 100,
    category: 'Momos',
    type: 'veg',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cda687?w=400&h=400&fit=crop',
    spicy: 1
  },
  {
    id: '9',
    name: 'Chicken Momos',
    description: 'Steamed dumplings filled with spiced chicken and herbs',
    price: 120,
    category: 'Momos',
    type: 'non-veg',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=400&fit=crop',
    spicy: 2
  },
  {
    id: '10',
    name: 'Fried Momos',
    description: 'Golden fried dumplings with spicy chilli sauce',
    price: 110,
    category: 'Momos',
    type: 'veg',
    image: 'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=400&h=400&fit=crop',
    spicy: 2
  },

  // Mains - Rice & Noodles with Gravy
  {
    id: '11',
    name: 'Chicken Fried Rice',
    description: 'Wok-tossed rice with tender chicken and vegetables',
    price: 150,
    category: 'Mains',
    type: 'non-veg',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop',
    spicy: 2
  },
  {
    id: '12',
    name: 'Vegetable Fried Rice',
    description: 'Fresh seasonal vegetables with aromatic rice',
    price: 130,
    category: 'Mains',
    type: 'veg',
    image: 'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=400&h=400&fit=crop',
    spicy: 2
  },
  {
    id: '13',
    name: 'Hakka Noodles',
    description: 'Stir-fried noodles with vegetables and soy sauce',
    price: 140,
    category: 'Mains',
    type: 'veg',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cda687?w=400&h=400&fit=crop',
    spicy: 2
  },
  {
    id: '14',
    name: 'Chicken Hakka Noodles',
    description: 'Tender chicken with stir-fried noodles',
    price: 160,
    category: 'Mains',
    type: 'non-veg',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=400&fit=crop',
    spicy: 2
  },
  {
    id: '15',
    name: 'Paneer Fried Rice',
    description: 'Paneer cubes with wok-tossed rice and vegetables',
    price: 145,
    category: 'Mains',
    type: 'veg',
    image: 'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=400&h=400&fit=crop',
    spicy: 2
  },
  {
    id: '16',
    name: 'Chilli Chicken with Rice',
    description: 'Spiced chicken served with fragrant rice',
    price: 170,
    category: 'Mains',
    type: 'non-veg',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop',
    spicy: 3
  },

  // Desserts
  {
    id: '17',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center',
    price: 85,
    category: 'Desserts',
    type: 'veg',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop',
    spicy: 0
  },
  {
    id: '18',
    name: 'Mango Sorbet',
    description: 'Refreshing mango-flavored frozen dessert',
    price: 80,
    category: 'Desserts',
    type: 'veg',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e157?w=400&h=400&fit=crop',
    spicy: 0
  },
  {
    id: '19',
    name: 'Gulab Jamun',
    description: 'Traditional sweet dumplings in sugar syrup',
    price: 75,
    category: 'Desserts',
    type: 'veg',
    image: 'https://images.unsplash.com/photo-1585518419158-94f0b1b0e1e5?w=400&h=400&fit=crop',
    spicy: 0
  },
  {
    id: '20',
    name: 'Rasmalai',
    description: 'Soft cheese balls in creamy flavored milk',
    price: 95,
    category: 'Desserts',
    type: 'veg',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop',
    spicy: 0
  },
];

export const categories = ['All', 'Soups', 'Starters', 'Momos', 'Mains', 'Desserts'];
