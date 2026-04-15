export type Product = {
  id: string
  name: string
  description: string
  price: number
  image: string
  tags: string[]
}

export const products: Product[] = [
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    description: 'Creamy matcha with oat milk and a touch of honey.',
    price: 6,
    image: 'https://images.unsplash.com/photo-1510627498534-cf7e9002facc?auto=format&fit=crop&w=900&q=80',
    tags: ['green tea', 'iced', 'sweet'],
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew Coffee',
    description: 'Smooth cold brew served over ice with citrus notes.',
    price: 5,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
    tags: ['coffee', 'iced', 'bold'],
  },
  {
    id: 'berry-smoothie',
    name: 'Berry Smoothie',
    description: 'Strawberry and blueberry blend with banana and almond milk.',
    price: 7,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    tags: ['fruit', 'sweet', 'vegan'],
  },
  {
    id: 'turmeric-spice',
    name: 'Turmeric Spice Latte',
    description: 'Warm turmeric latte with cinnamon, ginger, and coconut milk.',
    price: 6,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80',
    tags: ['wellness', 'warm', 'spiced'],
  },
  {
    id: 'iced-chai',
    name: 'Iced Chai Tea',
    description: 'Aromatic chai spices with black tea, milk, and ice.',
    price: 5.50,
    image: 'https://images.unsplash.com/photo-1599599810694-e6eee20e0af2?auto=format&fit=crop&w=900&q=80',
    tags: ['tea', 'iced', 'spiced'],
  },
  {
    id: 'lavender-cream',
    name: 'Lavender Vanilla Cream',
    description: 'Floral lavender with vanilla cream and a hint of honey.',
    price: 6.50,
    image: 'https://images.unsplash.com/photo-1455619452474-1235a0d44688?auto=format&fit=crop&w=900&q=80',
    tags: ['floral', 'sweet', 'iced'],
  },
  {
    id: 'espresso-shot',
    name: 'Double Espresso Shot',
    description: 'Two shots of premium espresso for maximum caffeine boost.',
    price: 4.00,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b8d5?auto=format&fit=crop&w=900&q=80',
    tags: ['coffee', 'bold', 'energizing'],
  },
  {
    id: 'mango-lassi',
    name: 'Mango Lassi',
    description: 'Traditional mango yogurt drink with cardamom spice.',
    price: 6.00,
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=900&q=80',
    tags: ['fruit', 'sweet', 'creamy'],
  },
  {
    id: 'peppermint-mocha',
    name: 'Peppermint Mocha',
    description: 'Rich chocolate and espresso with cool peppermint cream.',
    price: 7.00,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
    tags: ['coffee', 'sweet', 'chocolate'],
  },
  {
    id: 'fresh-lemonade',
    name: 'Fresh Lemonade',
    description: 'Freshly squeezed lemon juice with natural sweetener and ice.',
    price: 4.50,
    image: 'https://images.unsplash.com/photo-1585518419759-797056e8c1ce?auto=format&fit=crop&w=900&q=80',
    tags: ['juice', 'refreshing', 'vegan'],
  },
  {
    id: 'protein-shake',
    name: 'Vanilla Protein Shake',
    description: 'Whey protein powder with banana, vanilla, and almond milk.',
    price: 7.50,
    image: 'https://images.unsplash.com/photo-1594381898411-88a66fb6b5e1?auto=format&fit=crop&w=900&q=80',
    tags: ['protein', 'fitness', 'sweet'],
  },
]
