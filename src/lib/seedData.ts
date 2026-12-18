import { FoodItem, SiteSettings } from '../types';

export const initialSiteSettings: SiteSettings = {
  restaurant_name: 'Oma Kitchen',
  whatsapp_number: '+2348146186937',
  business_address: '15 Admiralty Way, Lekki Phase 1, Lagos, Nigeria',
  delivery_fee: 1500,
  hero_heading: 'Delicious Nigerian Meals, Made With Love.',
  hero_subheading: 'From the rich taste of Nigerian jollof to the irresistible goodness of Ewa Agoyin, Oma Kitchen brings your favourite Nigerian delicacies closer to you.',
  about_story: 'At Oma Kitchen, we believe that good food brings people together. Our passion is serving delicious Nigerian meals prepared with care, flavour, and a love for authentic local cuisine.',
  mission: 'To serve delicious, affordable, and satisfying Nigerian meals while creating memorable food experiences for every customer.',
  vision: 'To become a trusted food brand known for quality, authentic Nigerian taste, and excellent customer experience.',
  social_links: {
    instagram: 'https://instagram.com/omakitchen',
    facebook: 'https://facebook.com/omakitchen',
    twitter: 'https://twitter.com/omakitchen',
    tiktok: 'https://tiktok.com/@omakitchen'
  }
};

export const initialFoodItems: FoodItem[] = [
  {
    id: 'food-1',
    name: 'Nigerian Jollof Rice',
    description: 'Smoky, flavourful Nigerian party-style jollof rice cooked with rich tomatoes, peppers, and carefully selected spices.',
    price: 3500,
    category: 'Rice Dishes',
    image_url: 'https://images.unsplash.com/photo-1594998893017-36147fc3e01a?auto=format&fit=crop&w=800&q=80',
    is_available: true,
    is_featured: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'food-2',
    name: 'Ewa Agoyin',
    description: 'Soft, perfectly cooked beans served with rich, spicy, traditional Agoyin pepper sauce.',
    price: 2500,
    category: 'Beans and Local Dishes',
    image_url: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=800&q=80',
    is_available: true,
    is_featured: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'food-3',
    name: 'Fried Rice',
    description: 'Delicious Nigerian fried rice prepared with colourful vegetables, seasoning, and flavourful ingredients.',
    price: 4000,
    category: 'Rice Dishes',
    image_url: '/src/assets/images/regenerated_image_1797538547835.jpg',
    is_available: true,
    is_featured: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'food-4',
    name: 'White Rice and Stew',
    description: 'Freshly prepared white rice served with rich Nigerian tomato stew and tender meat.',
    price: 3000,
    category: 'Rice Dishes',
    image_url: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80',
    is_available: true,
    is_featured: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'food-5',
    name: 'Beans and Plantain',
    description: 'Deliciously cooked beans served with sweet, golden-fried ripe plantain.',
    price: 3500,
    category: 'Beans and Local Dishes',
    image_url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    is_available: true,
    is_featured: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'food-6',
    name: 'Ofada Rice and Ayamase Sauce',
    description: 'Local Ofada rice paired with authentic, flavour-packed green pepper Ayamase sauce (designer stew).',
    price: 5000,
    category: 'Rice Dishes',
    image_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    is_available: true,
    is_featured: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'food-7',
    name: 'Pounded Yam and Egusi Soup',
    description: 'Smooth, fluffy pounded yam served with rich, meaty egusi soup loaded with stockfish and pomo.',
    price: 5500,
    category: 'Swallow and Soups',
    image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    is_available: true,
    is_featured: false,
    created_at: new Date().toISOString()
  },
  {
    id: 'food-8',
    name: 'Amala and Ewedu',
    description: 'Traditional dark yam flour amala served with smooth ewedu soup and gbegiri.',
    price: 4500,
    category: 'Swallow and Soups',
    image_url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    is_available: true,
    is_featured: false,
    created_at: new Date().toISOString()
  },
  {
    id: 'food-9',
    name: 'Grilled Chicken (Per Portion)',
    description: 'Juicy, well-marinated chicken grilled to golden perfection with local spices.',
    price: 2500,
    category: 'Proteins and Sides',
    image_url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    is_available: true,
    is_featured: false,
    created_at: new Date().toISOString()
  },
  {
    id: 'food-10',
    name: 'Fried Plantain (Dodo)',
    description: 'Sweet ripe plantains fried to golden brown perfection.',
    price: 1200,
    category: 'Proteins and Sides',
    image_url: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
    is_available: true,
    is_featured: false,
    created_at: new Date().toISOString()
  },
  {
    id: 'food-11',
    name: 'Moi Moi',
    description: 'Steamed blended bean pudding made with peppers, onions, fish, and boiled eggs.',
    price: 1500,
    category: 'Proteins and Sides',
    image_url: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    is_available: true,
    is_featured: false,
    created_at: new Date().toISOString()
  },
  {
    id: 'food-12',
    name: 'Chapman Cocktail',
    description: 'Refreshing Nigerian signature cocktail with a blend of fruit juices, cucumber, and lime.',
    price: 1500,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    is_available: true,
    is_featured: false,
    created_at: new Date().toISOString()
  },
  {
    id: 'food-13',
    name: 'Zobo Drink (Bottle)',
    description: 'Chilled, organic hibiscus flower drink brewed with ginger, pineapple, and natural spices.',
    price: 1000,
    category: 'Drinks',
    image_url: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=800&q=80',
    is_available: true,
    is_featured: false,
    created_at: new Date().toISOString()
  }
];
