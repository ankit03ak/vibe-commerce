import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';
import CheckoutModal from './components/CheckoutModal';
import ReceiptModal from './components/ReceiptModal';
import {
  getProducts,
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  checkout,
} from './services/api';
import toast, { Toaster } from 'react-hot-toast';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      if (data.success) {
        setProducts(data.products);
      }
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const fetchCart = async () => {
    try {
      const data = await getCart();
      if (data.success) {
        setCart(data.cart);
      }
    } catch (error) {
      toast.error('Failed to load cart');
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      setLoading(true);
      const data = await addToCart(productId, 1);
      if (data.success) {
        setCart(data.cart);
        setShowCart(true);
        toast.success('Added to cart successfully!');
      }
    } catch (error) {
      toast.error('Failed to add to cart');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      const data = await updateCartItem(productId, newQuantity);
      if (data.success) {
        setCart(data.cart);
      }
    } catch (error) {
      toast.error('Failed to update quantity');
    }
  };

  const handleRemoveFromCart = async (productId) => {
    try {
      const data = await removeFromCart(productId);
      if (data.success) {
        setCart(data.cart);
        toast.success('Item removed from cart');
      }
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const handleCheckout = async (customerInfo) => {
    try {
      setLoading(true);
      const data = await checkout(cart.items, customerInfo);
      if (data.success) {
        setReceipt(data.receipt);
        setShowCheckout(false);
        setShowReceipt(true);
        setCart({ items: [], total: 0 });
        toast.success('Order placed successfully!');
      }
    } catch (error) {
      toast.error('Checkout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };




  const cartItemsCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <Header
  cartItemsCount={cartItemsCount}
  onCartClick={() => {
    fetchCart();   
    setShowCart(true);
  }}
/>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 py-6">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
            Featured Products
          </h2>
          <p className="text-gray-600">
            Discover our latest collection of amazing products
          </p>
        </div>

        {loading && products.length === 0 ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mb-4"></div>
              <p className="text-gray-600">Loading products...</p>
            </div>
          </div>
        ) : (
          <div className="cursor-pointer grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard 
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                loading={loading}
              />
            ))}
          </div>
        )}

        {!loading && products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No products available</p>
          </div>
        )}
      </main>

      <CartSidebar
        isOpen={showCart}
        onClose={() => setShowCart(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={() => {
          setShowCart(false);
          setShowCheckout(true);
        }}
      />

      <CheckoutModal
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        cart={cart}
        onSubmit={handleCheckout}
        loading={loading}
      />

      <ReceiptModal
        isOpen={showReceipt}
        onClose={() => setShowReceipt(false)}
        receipt={receipt}
      />
      <Toaster position="top-right" reverseOrder={false}/>
    </div>
  );
}

export default App;