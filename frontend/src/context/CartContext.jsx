import React, { createContext, useState, useEffect, useContext } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  
  useEffect(() => {
    const savedCart = localStorage.getItem('goldilocks_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        setCartItems([]);
      }
    }
  }, []);

  
  const saveCart = (items) => {
    setCartItems(items);
    localStorage.setItem('goldilocks_cart', JSON.stringify(items));
  };

  
  const addToCart = (product, quantity = 1) => {
    const existing = cartItems.find(item => item.productId === product._id);
    
    if (existing) {
      const newQty = existing.quantity + quantity;
      
      if (product.stock !== undefined && newQty > product.stock) {
        alert(`Sorry! We only have ${product.stock} units of ${product.name} left.`);
        return;
      }
      const updated = cartItems.map(item =>
        item.productId === product._id ? { ...item, quantity: newQty } : item
      );
      saveCart(updated);
    } else {
      if (product.stock !== undefined && product.stock <= 0) {
        alert(`Sorry! ${product.name} is currently out of stock.`);
        return;
      }
      const newItem = {
        productId: product._id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl || 'coffee_tini',
        quantity: quantity,
        stock: product.stock
      };
      saveCart([...cartItems, newItem]);
    }
    
    
    setIsCartOpen(true);
  };

  
  const removeFromCart = (productId) => {
    const updated = cartItems.filter(item => item.productId !== productId);
    saveCart(updated);
  };

  
  const updateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId);
      return;
    }

    const updated = cartItems.map(item => {
      if (item.productId === productId) {
        if (item.stock !== undefined && newQty > item.stock) {
          alert(`Sorry! We only have ${item.stock} units in stock.`);
          return item;
        }
        return { ...item, quantity: newQty };
      }
      return item;
    });
    saveCart(updated);
  };

  
  const clearCart = () => {
    saveCart([]);
  };

  
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + item.quantity * item.price, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
export default CartContext;
