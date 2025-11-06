import axios from 'axios';

const API_BASE_URL = 'https://vibe-comm.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getProducts = async () => {
  try {
    const response = await api.get('/products');
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

export const getProductById = async (productId) => {
  try {
    const response = await api.get(`/products/${productId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
};

export const getCart = async (userId = 'guest') => {
  try {
    const response = await api.get(`/cart?userId=${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching cart:', error);
    throw error;
  }
};

export const addToCart = async (productId, quantity = 1, userId = 'guest') => {
  try {
    const response = await api.post('/cart', {
      productId,
      quantity,
      userId,
    });
    return response.data;
  } catch (error) {
    console.error('Error adding to cart:', error);
    throw error;
  }
};

export const updateCartItem = async (productId, quantity, userId = 'guest') => {
  try {
    const response = await api.put(`/cart/${productId}`, {
      quantity,
      userId,
    });
    return response.data;
  } catch (error) {
    console.error('Error updating cart:', error);
    throw error;
  }
};

export const removeFromCart = async (productId, userId = 'guest') => {
  try {
    const response = await api.delete(`/cart/${productId}?userId=${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error removing from cart:', error);
    throw error;
  }
};

export const checkout = async (cartItems, customerInfo, userId = 'guest') => {
  try {
    const response = await api.post('/checkout', {
      cartItems,
      customerInfo,
      userId,
    });
    return response.data;
  } catch (error) {
    console.error('Error during checkout:', error);
    throw error;
  }
};

export default api;