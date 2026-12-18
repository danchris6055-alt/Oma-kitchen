export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  is_available: boolean;
  is_featured: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface OrderItem {
  id?: string;
  order_id?: string;
  food_item_id: string;
  food_name: string;
  unit_price: number;
  quantity: number;
  subtotal: number;
}

export interface Order {
  id: string;
  order_reference: string;
  customer_name: string;
  phone_number: string;
  whatsapp_number?: string;
  delivery_address: string;
  delivery_date: string;
  delivery_time: string;
  additional_requests?: string;
  order_notes?: string;
  subtotal: number;
  delivery_fee: number;
  total_amount: number;
  status: 'Pending' | 'Processing' | 'Ready' | 'Delivered' | 'Cancelled';
  created_at: string;
  items?: OrderItem[];
}

export interface ContactMessage {
  id: string;
  full_name: string;
  email: string;
  phone_number: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface SiteSettings {
  restaurant_name: string;
  whatsapp_number: string;
  business_address: string;
  delivery_fee: number;
  hero_heading: string;
  hero_subheading: string;
  about_story: string;
  mission: string;
  vision: string;
  social_links: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    tiktok?: string;
  };
}

export type FoodCategory = 
  | 'All'
  | 'Rice Dishes'
  | 'Beans and Local Dishes'
  | 'Swallow and Soups'
  | 'Proteins and Sides'
  | 'Special Combos'
  | 'Drinks';
