import React, { createContext, useContext, useState, useEffect } from 'react';
import { FoodItem, Order, ContactMessage, SiteSettings, OrderItem } from '../types';
import { initialFoodItems, initialSiteSettings } from '../lib/seedData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { toast } from 'sonner';

export interface CartItem {
  food: FoodItem;
  quantity: number;
}

interface RestaurantContextType {
  foodItems: FoodItem[];
  siteSettings: SiteSettings;
  orders: Order[];
  messages: ContactMessage[];
  cart: CartItem[];
  isOrderModalOpen: boolean;
  selectedFoodForOrder: FoodItem | null;
  isAdminLoggedIn: boolean;
  adminEmail: string;
  isSupabaseActive: boolean;
  loading: boolean;
  
  // Actions
  openOrderModal: (food?: FoodItem) => void;
  closeOrderModal: () => void;
  addToCart: (food: FoodItem, quantity?: number) => void;
  updateCartQuantity: (foodId: string, quantity: number) => void;
  removeFromCart: (foodId: string) => void;
  clearCart: () => void;
  
  placeOrder: (orderData: Omit<Order, 'id' | 'order_reference' | 'subtotal' | 'total_amount' | 'status' | 'created_at' | 'delivery_fee'> & { delivery_fee?: number }) => Promise<string | null>;
  submitContactMessage: (msg: Omit<ContactMessage, 'id' | 'is_read' | 'created_at'>) => Promise<boolean>;
  
  // Admin actions
  adminLogin: (pass: string) => Promise<boolean>;
  adminLogout: () => void;
  addFoodItem: (item: Omit<FoodItem, 'id' | 'created_at'>) => Promise<boolean>;
  updateFoodItem: (id: string, item: Partial<FoodItem>) => Promise<boolean>;
  deleteFoodItem: (id: string) => Promise<boolean>;
  updateOrderStatus: (orderId: string, status: Order['status']) => Promise<boolean>;
  deleteMessage: (msgId: string) => Promise<boolean>;
  markMessageAsRead: (msgId: string) => Promise<boolean>;
  updateSiteSettings: (newSettings: Partial<SiteSettings>) => Promise<boolean>;
  refreshData: () => Promise<void>;
}

const RestaurantContext = createContext<RestaurantContextType | undefined>(undefined);

export const RestaurantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [foodItems, setFoodItems] = useState<FoodItem[]>(() => {
    const saved = localStorage.getItem('oma_food_items');
    return saved ? JSON.parse(saved) : initialFoodItems;
  });
  
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('oma_site_settings');
    return saved ? JSON.parse(saved) : initialSiteSettings;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('oma_orders');
    return saved ? JSON.parse(saved) : [
      {
        id: 'ord-101',
        order_reference: 'OMA-849201',
        customer_name: 'Chidi Okoro',
        phone_number: '08031234567',
        whatsapp_number: '08031234567',
        delivery_address: '42 Broad Street, Marina, Lagos',
        delivery_date: '2026-12-10',
        delivery_time: '2:00 PM',
        additional_requests: 'Extra pepper please',
        order_notes: 'Call on arrival',
        subtotal: 7000,
        delivery_fee: 1500,
        total_amount: 8500,
        status: 'Processing',
        created_at: new Date().toISOString(),
        items: [
          { food_item_id: 'food-1', food_name: 'Nigerian Jollof Rice', unit_price: 3500, quantity: 2, subtotal: 7000 }
        ]
      }
    ];
  });

  const [messages, setMessages] = useState<ContactMessage[]>(() => {
    const saved = localStorage.getItem('oma_messages');
    return saved ? JSON.parse(saved) : [
      {
        id: 'msg-1',
        full_name: 'Amina Bello',
        email: 'amina@example.com',
        phone_number: '08098765432',
        subject: 'Catering Inquiry for Birthday',
        message: 'Hello Oma Kitchen, I want to inquire about catering services for 50 guests next weekend.',
        is_read: false,
        created_at: new Date().toISOString()
      }
    ];
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedFoodForOrder, setSelectedFoodForOrder] = useState<FoodItem | null>(null);
  
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('oma_admin_auth') === 'true';
  });
  const [adminEmail, setAdminEmail] = useState<string>(() => {
    return localStorage.getItem('oma_admin_email') || 'admin@omakitchen.ng';
  });
  
  const [loading, setLoading] = useState<boolean>(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('oma_food_items', JSON.stringify(foodItems));
  }, [foodItems]);

  useEffect(() => {
    localStorage.setItem('oma_site_settings', JSON.stringify(siteSettings));
  }, [siteSettings]);

  useEffect(() => {
    localStorage.setItem('oma_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('oma_messages', JSON.stringify(messages));
  }, [messages]);

  // Fetch from Supabase on mount if configured
  const refreshData = async () => {
    if (!isSupabaseConfigured || !supabase) return;
    setLoading(true);
    try {
      const { data: foodData, error: foodErr } = await supabase.from('food_items').select('*');
      if (!foodErr && foodData && foodData.length > 0) {
        setFoodItems(foodData);
      }

      const { data: settingsData, error: setErr } = await supabase.from('site_settings').select('*');
      if (!setErr && settingsData && settingsData.length > 0) {
        const mergedSettings: Record<string, any> = { ...initialSiteSettings };
        settingsData.forEach((s: any) => {
          mergedSettings[s.setting_key] = s.setting_value;
        });
        setSiteSettings(mergedSettings as SiteSettings);
      }

      const { data: ordersData, error: ordErr } = await supabase.from('orders').select('*, order_items(*)');
      if (!ordErr && ordersData) {
        setOrders(ordersData.map((o: any) => ({ ...o, items: o.order_items })));
      }

      const { data: msgData, error: msgErr } = await supabase.from('contact_messages').select('*');
      if (!msgErr && msgData) {
        setMessages(msgData);
      }
    } catch (err) {
      console.error('Supabase fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  const openOrderModal = (food?: FoodItem) => {
    if (food) {
      setSelectedFoodForOrder(food);
      addToCart(food, 1);
    } else {
      setSelectedFoodForOrder(null);
    }
    setIsOrderModalOpen(true);
  };

  const closeOrderModal = () => {
    setIsOrderModalOpen(false);
    setSelectedFoodForOrder(null);
  };

  const addToCart = (food: FoodItem, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.food.id === food.id);
      if (existing) {
        return prev.map(item => 
          item.food.id === food.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { food, quantity }];
    });
    toast.success(`Added ${food.name} to your order selection!`);
  };

  const updateCartQuantity = (foodId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(foodId);
      return;
    }
    setCart(prev => prev.map(item => item.food.id === foodId ? { ...item, quantity } : item));
  };

  const removeFromCart = (foodId: string) => {
    setCart(prev => prev.filter(item => item.food.id !== foodId));
    toast.info('Item removed from order selection.');
  };

  const clearCart = () => {
    setCart([]);
  };

  const placeOrder = async (orderData: Omit<Order, 'id' | 'order_reference' | 'subtotal' | 'total_amount' | 'status' | 'created_at' | 'delivery_fee'> & { delivery_fee?: number }) => {
    if (cart.length === 0) {
      toast.error('Please select at least one food item to order.');
      return null;
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.food.price * item.quantity), 0);
    const delivery_fee = siteSettings.delivery_fee || 1500;
    const total_amount = subtotal + delivery_fee;
    const order_reference = 'OMA-' + Math.floor(100000 + Math.random() * 900000);
    const orderId = 'ord-' + Date.now();
    const createdAt = new Date().toISOString();

    const orderItems: OrderItem[] = cart.map(item => ({
      food_item_id: item.food.id,
      food_name: item.food.name,
      unit_price: item.food.price,
      quantity: item.quantity,
      subtotal: item.food.price * item.quantity
    }));

    const newOrder: Order = {
      id: orderId,
      order_reference,
      ...orderData,
      subtotal,
      delivery_fee,
      total_amount,
      status: 'Pending',
      created_at: createdAt,
      items: orderItems
    };

    if (isSupabaseConfigured && supabase) {
      try {
        const { data: insertedOrder, error: ordError } = await supabase
          .from('orders')
          .insert({
            order_reference,
            customer_name: orderData.customer_name,
            phone_number: orderData.phone_number,
            whatsapp_number: orderData.whatsapp_number,
            delivery_address: orderData.delivery_address,
            delivery_date: orderData.delivery_date,
            delivery_time: orderData.delivery_time,
            additional_requests: orderData.additional_requests,
            order_notes: orderData.order_notes,
            subtotal,
            delivery_fee,
            total_amount,
            status: 'Pending'
          })
          .select()
          .single();

        if (ordError) {
          console.warn('Supabase order insert warning:', ordError);
        } else if (insertedOrder) {
          const itemsToInsert = orderItems.map(i => ({
            order_id: insertedOrder.id,
            food_item_id: i.food_item_id,
            food_name: i.food_name,
            unit_price: i.unit_price,
            quantity: i.quantity,
            subtotal: i.subtotal
          }));
          await supabase.from('order_items').insert(itemsToInsert);
        }
      } catch (err) {
        console.error('Failed to save order to Supabase:', err);
      }
    }

    setOrders(prev => [newOrder, ...prev]);
    toast.success('Order placed successfully! Redirecting to WhatsApp...');
    return order_reference;
  };

  const submitContactMessage = async (msg: Omit<ContactMessage, 'id' | 'is_read' | 'created_at'>) => {
    const newMessage: ContactMessage = {
      id: 'msg-' + Date.now(),
      ...msg,
      is_read: false,
      created_at: new Date().toISOString()
    };

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('contact_messages').insert({
          full_name: msg.full_name,
          email: msg.email,
          phone_number: msg.phone_number,
          subject: msg.subject,
          message: msg.message,
          is_read: false
        });
      } catch (err) {
        console.error('Error saving contact message:', err);
      }
    }

    setMessages(prev => [newMessage, ...prev]);
    toast.success('Your message has been sent successfully! We will get back to you soon.');
    return true;
  };

  // Admin Actions
  const adminLogin = async (pass: string) => {
    if (pass === 'DANCHRIS605') {
      setIsAdminLoggedIn(true);
      setAdminEmail('admin@omakitchen.ng');
      localStorage.setItem('oma_admin_auth', 'true');
      localStorage.setItem('oma_admin_email', 'admin@omakitchen.ng');
      toast.success('Admin login successful!');
      return true;
    }

    toast.error('Invalid admin password. Please use DANCHRIS605');
    return false;
  };

  const adminLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('oma_admin_auth');
    localStorage.removeItem('oma_admin_email');
    if (supabase) {
      supabase.auth.signOut();
    }
    toast.info('Logged out from admin dashboard.');
  };

  const addFoodItem = async (item: Omit<FoodItem, 'id' | 'created_at'>) => {
    const newItem: FoodItem = {
      id: 'food-' + Date.now(),
      ...item,
      created_at: new Date().toISOString()
    };

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.from('food_items').insert(newItem).select().single();
        if (error) {
          console.error('Supabase addFoodItem error:', error);
          toast.error(`Supabase error: ${error.message || error.code}`);
          // Fallback to local state so user isn't blocked
          setFoodItems(prev => [newItem, ...prev]);
          toast.success('Food item added to local state (Supabase rejected insert).');
          return true;
        } else if (data) {
          setFoodItems(prev => [data, ...prev]);
          toast.success('Food item added successfully to Supabase & website!');
          return true;
        }
      } catch (err: any) {
        console.error('Error adding food item:', err);
        toast.error(`Error: ${err.message || err}`);
      }
    }

    setFoodItems(prev => [newItem, ...prev]);
    toast.success('Food item added successfully!');
    return true;
  };

  const updateFoodItem = async (id: string, updatedFields: Partial<FoodItem>) => {
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.from('food_items').update(updatedFields).eq('id', id);
        if (error) {
          console.error('Supabase updateFoodItem error:', error);
          toast.error(`Supabase error: ${error.message}`);
        } else {
          toast.success('Food item updated in Supabase & website!');
        }
      } catch (err: any) {
        console.error('Error updating food item:', err);
      }
    }

    setFoodItems(prev => prev.map(f => f.id === id ? { ...f, ...updatedFields, updated_at: new Date().toISOString() } : f));
    return true;
  };

  const deleteFoodItem = async (id: string) => {
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.from('food_items').delete().eq('id', id);
        if (error) {
          console.error('Supabase deleteFoodItem error:', error);
          toast.error(`Supabase error: ${error.message}`);
        } else {
          toast.success('Food item deleted from Supabase.');
        }
      } catch (err: any) {
        console.error('Error deleting food item:', err);
      }
    }

    setFoodItems(prev => prev.filter(f => f.id !== id));
    return true;
  };

  const updateOrderStatus = async (orderId: string, status: Order['status']) => {
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('orders').update({ status }).eq('id', orderId);
      } catch (err) {
        console.error('Error updating order status:', err);
      }
    }

    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    toast.success(`Order status updated to ${status}`);
    return true;
  };

  const deleteMessage = async (msgId: string) => {
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('contact_messages').delete().eq('id', msgId);
      } catch (err) {
        console.error('Error deleting message:', err);
      }
    }
    setMessages(prev => prev.filter(m => m.id !== msgId));
    toast.success('Message deleted.');
    return true;
  };

  const markMessageAsRead = async (msgId: string) => {
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('contact_messages').update({ is_read: true }).eq('id', msgId);
      } catch (err) {
        console.error('Error marking message read:', err);
      }
    }
    setMessages(prev => prev.map(m => m.id === msgId ? { ...m, is_read: true } : m));
    return true;
  };

  const updateSiteSettings = async (newSettings: Partial<SiteSettings>) => {
    const updated = { ...siteSettings, ...newSettings };
    setSiteSettings(updated);
    
    if (isSupabaseConfigured && supabase) {
      try {
        for (const [key, value] of Object.entries(newSettings)) {
          await supabase.from('site_settings').upsert({
            setting_key: key,
            setting_value: value,
            updated_at: new Date().toISOString()
          }, { onConflict: 'setting_key' });
        }
      } catch (err) {
        console.error('Error saving site settings:', err);
      }
    }

    toast.success('Website settings updated successfully!');
    return true;
  };

  return (
    <RestaurantContext.Provider value={{
      foodItems,
      siteSettings,
      orders,
      messages,
      cart,
      isOrderModalOpen,
      selectedFoodForOrder,
      isAdminLoggedIn,
      adminEmail,
      isSupabaseActive: isSupabaseConfigured,
      loading,
      openOrderModal,
      closeOrderModal,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      placeOrder,
      submitContactMessage,
      adminLogin,
      adminLogout,
      addFoodItem,
      updateFoodItem,
      deleteFoodItem,
      updateOrderStatus,
      deleteMessage,
      markMessageAsRead,
      updateSiteSettings,
      refreshData
    }}>
      {children}
    </RestaurantContext.Provider>
  );
};

export const useRestaurant = () => {
  const context = useContext(RestaurantContext);
  if (!context) {
    throw new Error('useRestaurant must be used within a RestaurantProvider');
  }
  return context;
};
