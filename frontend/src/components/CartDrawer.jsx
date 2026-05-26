import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { X, Trash2, Plus, Minus, ArrowRight, CheckCircle, CreditCard, Truck, ShoppingBag, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';


const MiniCan = ({ category }) => {
  const isCoffee = category?.toLowerCase().includes('coffee') || false;
  const imgSrc = isCoffee ? '/images/coffee_tini.png' : '/images/blackberry_spritz.png';

  return (
    <img 
      src={imgSrc} 
      alt={category} 
      className="w-12 h-20 object-contain filter drop-shadow-[2px_2px_0px_rgba(30,30,34,1)] flex-shrink-0"
    />
  );
};

export const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  
  
  const [checkoutStep, setCheckoutStep] = useState('cart');
  const [loading, setLoading] = useState(false);
  const [orderError, setOrderError] = useState(null);
  const [createdOrder, setCreatedOrder] = useState(null);

  
  const [address, setAddress] = useState({
    street: '',
    city: '',
    state: '',
    zip: ''
  });
  
  
  const [payment, setPayment] = useState({
    cardNumber: '4111 2222 3333 4444',
    cardExpiry: '12/28',
    cardCvc: '999'
  });

  const handleInputChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e) => {
    setPayment({ ...payment, [e.target.name]: e.target.value });
  };

  const handleNextStep = () => {
    if (checkoutStep === 'cart') {
      setCheckoutStep('shipping');
    } else if (checkoutStep === 'shipping') {
      if (!address.street || !address.city || !address.state || !address.zip) {
        alert('Please fill out all address fields.');
        return;
      }
      setCheckoutStep('payment');
    }
  };

  const handlePrevStep = () => {
    if (checkoutStep === 'shipping') setCheckoutStep('cart');
    if (checkoutStep === 'payment') setCheckoutStep('shipping');
  };

  const handleCheckoutSubmit = async () => {
    setLoading(true);
    setOrderError(null);
    try {
      const itemsPayload = cartItems.map(item => ({
        productId: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      }));

      const { data } = await api.post('/orders', {
        items: itemsPayload,
        totalPrice: cartTotal,
        shippingAddress: address
      });

      setCreatedOrder(data);
      clearCart();
      setCheckoutStep('success');
    } catch (err) {
      setOrderError(err.response?.data?.message || 'Checkout failed. Please verify catalog stocks.');
    } finally {
      setLoading(false);
    }
  };

  const resetCheckout = () => {
    setCheckoutStep('cart');
    setCreatedOrder(null);
    setOrderError(null);
    setIsCartOpen(false);
  };

  
  return (
    <div className={`fixed inset-0 z-50 overflow-hidden font-body transition-all duration-300 ${isCartOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}>
      <div 
        className="absolute inset-0 bg-brand-charcoal/70 backdrop-blur-sm" 
        onClick={() => resetCheckout()}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className={`w-screen max-w-md bg-brand-cream border-l-4 border-brand-charcoal flex flex-col shadow-2xl relative transform transition-transform duration-350 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          
          
          <div className="px-6 py-5 border-b-4 border-brand-charcoal flex items-center justify-between bg-brand-charcoal text-brand-cream">
            <h2 className="text-xl font-black tracking-tight flex items-center space-x-2">
              <ShoppingBag size={20} className="text-brand-coral" />
              <span>YOUR BAG</span>
            </h2>
            <button 
              onClick={() => resetCheckout()}
              className="text-brand-cream hover:text-brand-coral transition-colors p-1"
            >
              <X size={24} />
            </button>
          </div>

          
          <div className="flex-1 overflow-y-auto p-6">
            {orderError && (
              <div className="bg-red-100 border-2 border-brand-coral p-3 rounded mb-4 text-xs font-bold text-brand-coral">
                {orderError}
              </div>
            )}

            
            {checkoutStep === 'cart' && (
              <>
                {cartItems.length === 0 ? (
                  <div className="h-64 flex flex-col items-center justify-center text-center">
                    <ShoppingBag size={48} className="text-brand-charcoal opacity-20 mb-4" />
                    <p className="font-heading font-black text-brand-charcoal text-lg">YOUR BAG IS EMPTY</p>
                    <p className="text-xs text-brand-charcoal opacity-60 mt-1">Go add some main characters to get started!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div 
                        key={item.productId}
                        className="flex items-center space-x-4 p-3 bg-white border-2 border-brand-charcoal rounded-md shadow-[3px_3px_0px_rgba(30,30,34,1)]"
                      >
                        <MiniCan category={item.name} />
                        
                        <div className="flex-1">
                          <h4 className="font-heading text-sm font-bold text-brand-charcoal uppercase leading-tight">
                            {item.name}
                          </h4>
                          <span className="text-xs font-bold text-brand-coral font-mono">
                            ${item.price} each
                          </span>
                          
                          
                          <div className="flex items-center space-x-2 mt-2">
                            <button 
                              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                              className="p-1 bg-brand-cream border border-brand-charcoal rounded hover:bg-brand-charcoal hover:text-brand-cream transition-all flex items-center justify-center"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="text-xs font-black px-1.5">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                              className="p-1 bg-brand-cream border border-brand-charcoal rounded hover:bg-brand-charcoal hover:text-brand-cream transition-all flex items-center justify-center"
                            >
                              <Plus size={10} />
                            </button>
                          </div>
                        </div>

                        <button 
                          onClick={() => removeFromCart(item.productId)}
                          className="p-2 text-gray-400 hover:text-brand-coral hover:bg-red-50 rounded transition-colors"
                          title="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            
            {checkoutStep === 'shipping' && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-brand-charcoal font-black text-sm uppercase mb-2 border-b-2 border-brand-charcoal pb-1">
                  <Truck size={16} />
                  <span>Shipping Address</span>
                </div>
                
                <div>
                  <label className="block text-[10px] font-black uppercase text-brand-charcoal mb-1">Street Address</label>
                  <input 
                    type="text" 
                    name="street" 
                    value={address.street} 
                    onChange={handleInputChange} 
                    className="w-full bg-white border-2 border-brand-charcoal p-2 text-xs font-bold focus:outline-none rounded"
                    placeholder="123 Cozy Cottage Way"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-brand-charcoal mb-1">City</label>
                    <input 
                      type="text" 
                      name="city" 
                      value={address.city} 
                      onChange={handleInputChange} 
                      className="w-full bg-white border-2 border-brand-charcoal p-2 text-xs font-bold focus:outline-none rounded"
                      placeholder="Goldi-town"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-brand-charcoal mb-1">State</label>
                    <input 
                      type="text" 
                      name="state" 
                      value={address.state} 
                      onChange={handleInputChange} 
                      className="w-full bg-white border-2 border-brand-charcoal p-2 text-xs font-bold focus:outline-none rounded"
                      placeholder="NY"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-[10px] font-black uppercase text-brand-charcoal mb-1">Zip / Postal Code</label>
                  <input 
                    type="text" 
                    name="zip" 
                    value={address.zip} 
                    onChange={handleInputChange} 
                    className="w-full bg-white border-2 border-brand-charcoal p-2 text-xs font-bold focus:outline-none rounded"
                    placeholder="10001"
                  />
                </div>

                <div className="bg-brand-cream border border-brand-charcoal border-dashed p-3 rounded text-[11px] text-brand-charcoal mt-4 leading-normal">
                  🚚 <strong>Standard Delivery:</strong> Cans are packaged carefully with insulation to preserve freshness. Shipping handles transit within 2-4 business days.
                </div>
              </div>
            )}

            
            {checkoutStep === 'payment' && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-brand-charcoal font-black text-sm uppercase mb-2 border-b-2 border-brand-charcoal pb-1">
                  <CreditCard size={16} />
                  <span>Payment Authorization</span>
                </div>

                <div className="bg-brand-charcoal text-brand-cream p-4 rounded-lg shadow-lg relative overflow-hidden border-2 border-brand-charcoal">
                  <div className="absolute top-0 right-0 bg-brand-coral px-3 py-1 text-[8px] font-black uppercase tracking-widest text-white rounded-bl">
                    GOLDILOCKS
                  </div>
                  <div className="h-6 w-9 bg-yellow-400 rounded-sm mb-6 opacity-80" />
                  
                  <div className="font-mono text-sm tracking-widest mb-4">
                    {payment.cardNumber}
                  </div>
                  
                  <div className="flex justify-between font-mono text-[9px] uppercase">
                    <div>
                      <span className="block opacity-50 text-[7px]">Card Holder</span>
                      <span>{user?.name || 'GUEST CUSTOMER'}</span>
                    </div>
                    <div>
                      <span className="block opacity-50 text-[7px]">Expires</span>
                      <span>{payment.cardExpiry}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase text-brand-charcoal mb-1">Card Number</label>
                  <input 
                    type="text" 
                    name="cardNumber" 
                    value={payment.cardNumber} 
                    onChange={handlePaymentChange} 
                    className="w-full bg-white border-2 border-brand-charcoal p-2 text-xs font-mono focus:outline-none rounded"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-brand-charcoal mb-1">Expiration Date</label>
                    <input 
                      type="text" 
                      name="cardExpiry" 
                      value={payment.cardExpiry} 
                      onChange={handlePaymentChange} 
                      className="w-full bg-white border-2 border-brand-charcoal p-2 text-xs font-mono focus:outline-none rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-brand-charcoal mb-1">CVV / CVC</label>
                    <input 
                      type="text" 
                      name="cardCvc" 
                      value={payment.cardCvc} 
                      onChange={handlePaymentChange} 
                      className="w-full bg-white border-2 border-brand-charcoal p-2 text-xs font-mono focus:outline-none rounded"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-1.5 justify-center text-[10px] text-gray-500 font-bold uppercase mt-4">
                  <Lock size={12} />
                  <span>Secure 256-bit SSL encrypted checkout simulation</span>
                </div>
              </div>
            )}

            
            {checkoutStep === 'success' && createdOrder && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 pt-8">
                <CheckCircle size={56} className="text-brand-mint" />
                <h3 className="font-heading font-black text-xl text-brand-charcoal uppercase leading-none">ORDER SECURED!</h3>
                
                <p className="text-xs text-brand-charcoal max-w-xs leading-normal">
                  Thank you, <strong>{user?.name}</strong>! Your transaction was successfully processed. A copy of the receipt has been emailed.
                </p>

                <div className="w-full border-2 border-dashed border-brand-charcoal p-4 rounded bg-brand-cream text-xs space-y-2">
                  <div className="flex justify-between font-mono">
                    <span className="opacity-60">Order ID:</span>
                    <span className="font-bold text-brand-charcoal">{createdOrder._id}</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span className="opacity-60">Charged amount:</span>
                    <span className="font-bold text-brand-coral">${createdOrder.totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span className="opacity-60">Estimated Delivery:</span>
                    <span className="font-bold text-brand-mint">In 3 Business Days</span>
                  </div>
                </div>

                <button 
                  onClick={() => resetCheckout()}
                  className="w-full py-3.5 bg-brand-charcoal text-brand-cream font-heading font-bold text-sm tracking-wider uppercase border-2 border-brand-charcoal hover:bg-brand-coral hover:border-brand-coral transition-colors rounded shadow-[3px_3px_0px_rgba(30,30,34,1)] active:translate-x-0.5 active:translate-y-0.5"
                >
                  Return to Store
                </button>
              </div>
            )}

          </div>

          
          {checkoutStep !== 'success' && cartItems.length > 0 && (
            <div className="px-6 py-6 border-t-4 border-brand-charcoal bg-white flex flex-col space-y-4 flex-shrink-0">
              
              
              <div className="space-y-1.5 font-bold">
                <div className="flex justify-between text-xs text-brand-charcoal opacity-70">
                  <span>Subtotal:</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-brand-charcoal opacity-70">
                  <span>Shipping:</span>
                  <span className="text-brand-mint uppercase font-black">Free</span>
                </div>
                <div className="flex justify-between text-sm text-brand-charcoal font-black border-t border-brand-charcoal pt-2 mt-2 uppercase">
                  <span>Grand Total:</span>
                  <span className="text-brand-coral font-mono">${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              
              {!user ? (
                <div className="space-y-2">
                  <div className="bg-brand-cream border border-brand-coral text-[11px] p-2 text-center rounded font-bold text-brand-coral">
                    ⚠️ AUTHENTICATION REQUIRED TO CHECKOUT
                  </div>
                  <Link 
                    to="/login"
                    onClick={() => setIsCartOpen(false)}
                    className="w-full py-3.5 bg-brand-charcoal text-brand-cream font-heading font-bold text-xs tracking-wider uppercase text-center block rounded hover:bg-brand-coral transition-colors border-2 border-brand-charcoal shadow-[3px_3px_0px_rgba(30,30,34,1)]"
                  >
                    Log In to Continue
                  </Link>
                </div>
              ) : (
                <div className="flex space-x-3">
                  {checkoutStep !== 'cart' && (
                    <button 
                      onClick={handlePrevStep}
                      className="px-4 py-3 bg-brand-cream border-2 border-brand-charcoal text-brand-charcoal font-heading font-black text-xs uppercase rounded hover:bg-brand-charcoal hover:text-brand-cream transition-all flex items-center justify-center"
                    >
                      Back
                    </button>
                  )}
                  
                  {checkoutStep !== 'payment' ? (
                    <button 
                      onClick={handleNextStep}
                      className="flex-1 py-3.5 bg-brand-charcoal text-brand-cream font-heading font-black text-[10px] sm:text-xs tracking-widest uppercase hover:bg-brand-coral hover:border-brand-coral border-2 border-brand-charcoal rounded flex items-center justify-center space-x-2 transition-all shadow-[4px_4px_0px_rgba(30,30,34,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_rgba(30,30,34,1)]"
                    >
                      <span>Proceed to {checkoutStep === 'cart' ? 'Shipping' : 'Payment'}</span>
                      <ArrowRight size={14} />
                    </button>
                  ) : (
                    <button 
                      onClick={handleCheckoutSubmit}
                      disabled={loading}
                      className="flex-1 py-3.5 bg-brand-coral text-white font-heading font-black text-[10px] sm:text-xs tracking-widest uppercase border-2 border-brand-charcoal rounded flex items-center justify-center space-x-2 hover:bg-brand-coral/95 transition-all shadow-[4px_4px_0px_rgba(30,30,34,1)] active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-55"
                    >
                      <span>{loading ? 'Processing Transaction...' : 'Place Order'}</span>
                      <CheckCircle size={14} />
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
export default CartDrawer;
