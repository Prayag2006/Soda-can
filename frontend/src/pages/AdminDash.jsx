import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Plus, Edit2, Trash2, ShieldAlert, RefreshCw, ShoppingCart, Archive, DollarSign, Package, Check } from 'lucide-react';

export const AdminDash = () => {
  const { user, isAdmin, login, loading: authLoading } = useAuth();
  
  
  const [activeTab, setActiveTab] = useState('products'); 
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  
  const [editMode, setEditMode] = useState(false);
  const [productId, setProductId] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(14.99);
  const [stock, setStock] = useState(100);
  const [category, setCategory] = useState('Coffee-Tini');
  const [ingredientsInput, setIngredientsInput] = useState('Prickly Pear, Sodium & Magnesium');
  const [abv, setAbv] = useState('5%');
  const [calories, setCalories] = useState(84);
  const [sugar, setSugar] = useState('2.8g');

  const fetchDashboardData = async () => {
    setLoading(true);
    setError('');
    try {
      const [prodRes, orderRes] = await Promise.all([
        api.get('/products'),
        api.get('/orders')
      ]);
      setProducts(prodRes.data);
      setOrders(orderRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to download management records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && isAdmin) {
      fetchDashboardData();
    }
  }, [user, isAdmin]);

  
  if (authLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <RefreshCw className="animate-spin text-brand-coral" size={32} />
        <p className="font-heading text-xs font-bold text-brand-charcoal uppercase tracking-wider">Verifying Admin Status...</p>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-[70vh] max-w-lg mx-auto flex flex-col items-center justify-center p-8 text-center space-y-6">
        <ShieldAlert size={64} className="text-brand-coral" />
        <h2 className="font-heading font-black text-2xl text-brand-charcoal uppercase leading-none">ADMIN PRIVILEGES REQUIRED</h2>
        <p className="text-xs text-brand-charcoal opacity-75 leading-relaxed">
          Access denied. The dashboard can only be accessed by accounts marked as <strong>admin</strong>. Go to the Sign Up page and select <strong>ADMINISTRATOR</strong> to create a test profile.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <Link to="/register" className="px-6 py-3.5 bg-brand-charcoal text-brand-cream font-heading font-bold text-xs uppercase rounded border-2 border-brand-charcoal hover:bg-brand-coral hover:border-brand-coral transition-colors shadow-[4px_4px_0px_#1E1E22] text-center">
            Create Admin Account
          </Link>
          <button 
            onClick={async () => {
              try {
                await login('admin@goldilocks.com', 'admin123');
              } catch (e) {
                alert('Demo login failed: ' + e.message);
              }
            }}
            className="px-6 py-3.5 bg-brand-coral text-white font-heading font-black text-xs uppercase rounded border-2 border-brand-charcoal hover:opacity-95 transition-opacity shadow-[4px_4px_0px_#1E1E22]"
          >
            Demo Login as Admin
          </button>
        </div>
      </div>
    );
  }

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const parsedIngredients = ingredientsInput.split(',').map(i => i.trim()).filter(Boolean);
    const productPayload = {
      name,
      description,
      price: Number(price),
      stock: Number(stock),
      category,
      ingredients: parsedIngredients,
      nutrition: { abv, calories: Number(calories), sugar },
      imageUrl: category.toLowerCase().replace(/[^a-z]/g, '')
    };

    try {
      if (editMode) {
        await api.put(`/products/${productId}`, productPayload);
        setSuccess('Product successfully updated!');
      } else {
        await api.post('/products', productPayload);
        setSuccess('New product flavor created!');
      }
      resetProductForm();
      fetchDashboardData();
    } catch (err) {
      setError(err.response?.data?.message || 'Action failed');
    }
  };

  const handleEditInit = (prod) => {
    setEditMode(true);
    setProductId(prod._id);
    setName(prod.name);
    setDescription(prod.description);
    setPrice(prod.price);
    setStock(prod.stock);
    setCategory(prod.category);
    setIngredientsInput(prod.ingredients.join(', '));
    setAbv(prod.nutrition.abv);
    setCalories(prod.nutrition.calories);
    setSugar(prod.nutrition.sugar);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this product flavor?')) return;
    setError('');
    setSuccess('');
    try {
      await api.delete(`/products/${id}`);
      setSuccess('Product removed successfully');
      fetchDashboardData();
    } catch (err) {
      setError(err.response?.data?.message || 'Delete operation failed');
    }
  };

  const handleStatusChange = async (orderId, nextStatus) => {
    setError('');
    setSuccess('');
    try {
      await api.put(`/orders/${orderId}/status`, { status: nextStatus });
      setSuccess(`Order updated to status: ${nextStatus}`);
      fetchDashboardData();
    } catch (err) {
      setError(err.response?.data?.message || 'Status transition failed');
    }
  };

  const resetProductForm = () => {
    setEditMode(false);
    setProductId('');
    setName('');
    setDescription('');
    setPrice(14.99);
    setStock(100);
    setCategory('Coffee-Tini');
    setIngredientsInput('Prickly Pear, Sodium & Magnesium');
    setAbv('5%');
    setCalories(84);
    setSugar('2.8g');
  };

  
  const revenueTotal = orders.reduce((acc, o) => acc + (o.status !== 'Cancelled' ? o.totalPrice : 0), 0);
  const totalCans = products.reduce((acc, p) => acc + p.stock, 0);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 font-body">
      
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b-4 border-brand-charcoal pb-6 mb-8 gap-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-brand-coral uppercase font-bold">ADMIN PANEL</span>
          <h1 className="text-4xl font-black text-brand-charcoal uppercase leading-none">GOLDILOCKS COMMAND</h1>
        </div>
        <button 
          onClick={fetchDashboardData}
          className="px-4 py-2 border-2 border-brand-charcoal bg-white text-brand-charcoal font-heading font-black text-xs uppercase hover:bg-brand-charcoal hover:text-brand-cream transition-all flex items-center space-x-1.5 shadow-[3px_3px_0px_#1E1E22]"
        >
          <RefreshCw size={12} />
          <span>Sync Live Records</span>
        </button>
      </div>

      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10">
        <div className="bg-brand-cream border-4 border-brand-charcoal p-3 sm:p-5 rounded-2xl flex items-center space-x-2 sm:space-x-4 shadow-[4px_4px_0px_#1E1E22]">
          <div className="p-2 sm:p-3 bg-brand-coral text-white rounded-lg border-2 border-brand-charcoal"><DollarSign className="w-4 h-4 sm:w-5 sm:h-5" /></div>
          <div>
            <span className="text-[8px] sm:text-[10px] font-mono uppercase text-gray-500 block">Total revenue</span>
            <span className="text-sm sm:text-xl font-mono font-black text-brand-charcoal">${revenueTotal.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="bg-brand-cream border-4 border-brand-charcoal p-3 sm:p-5 rounded-2xl flex items-center space-x-2 sm:space-x-4 shadow-[4px_4px_0px_#1E1E22]">
          <div className="p-2 sm:p-3 bg-brand-gold text-white rounded-lg border-2 border-brand-charcoal"><Package className="w-4 h-4 sm:w-5 sm:h-5" /></div>
          <div>
            <span className="text-[8px] sm:text-[10px] font-mono uppercase text-gray-500 block">Total Stock</span>
            <span className="text-sm sm:text-xl font-mono font-black text-brand-charcoal">{totalCans} Cans</span>
          </div>
        </div>

        <div className="bg-brand-cream border-4 border-brand-charcoal p-3 sm:p-5 rounded-2xl flex items-center space-x-2 sm:space-x-4 shadow-[4px_4px_0px_#1E1E22]">
          <div className="p-2 sm:p-3 bg-brand-blue text-white rounded-lg border-2 border-brand-charcoal"><ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" /></div>
          <div>
            <span className="text-[8px] sm:text-[10px] font-mono uppercase text-gray-500 block">Transactions</span>
            <span className="text-sm sm:text-xl font-mono font-black text-brand-charcoal">{orders.length} Purchases</span>
          </div>
        </div>

        <div className="bg-brand-cream border-4 border-brand-charcoal p-3 sm:p-5 rounded-2xl flex items-center space-x-2 sm:space-x-4 shadow-[4px_4px_0px_#1E1E22]">
          <div className="p-2 sm:p-3 bg-brand-mint text-white rounded-lg border-2 border-brand-charcoal"><Archive className="w-4 h-4 sm:w-5 sm:h-5" /></div>
          <div>
            <span className="text-[8px] sm:text-[10px] font-mono uppercase text-gray-500 block">Flavors Active</span>
            <span className="text-sm sm:text-xl font-mono font-black text-brand-charcoal">{products.length} Profiles</span>
          </div>
        </div>
      </div>

      
      <div className="flex border-b-4 border-brand-charcoal mb-8">
        <button 
          onClick={() => setActiveTab('products')}
          className={`px-4 sm:px-6 py-2.5 sm:py-3 font-heading font-black text-xs uppercase tracking-wider border-t-4 border-x-4 border-brand-charcoal rounded-t-lg -mb-[4px] z-10 transition-all ${
            activeTab === 'products' ? 'bg-brand-charcoal text-brand-cream' : 'bg-transparent text-brand-charcoal hover:bg-gray-200'
          }`}
        >
          <span className="hidden sm:inline">Flavor Lab (Products)</span>
          <span className="sm:hidden">Products</span>
        </button>
        <button 
          onClick={() => setActiveTab('orders')}
          className={`ml-2 px-4 sm:px-6 py-2.5 sm:py-3 font-heading font-black text-xs uppercase tracking-wider border-t-4 border-x-4 border-brand-charcoal rounded-t-lg -mb-[4px] z-10 transition-all ${
            activeTab === 'orders' ? 'bg-brand-charcoal text-brand-cream' : 'bg-transparent text-brand-charcoal hover:bg-gray-200'
          }`}
        >
          <span className="hidden sm:inline">Dispatch Deck (Orders)</span>
          <span className="sm:hidden">Orders</span>
        </button>
      </div>

      
      {error && (
        <div className="bg-red-50 border-2 border-brand-coral p-3 rounded mb-6 text-xs font-bold text-brand-coral">{error}</div>
      )}
      {success && (
        <div className="bg-green-50 border-2 border-brand-mint p-3 rounded mb-6 text-xs font-bold text-brand-mint">{success}</div>
      )}

      
      {loading ? (
        <div className="py-20 text-center"><RefreshCw className="animate-spin inline text-brand-charcoal mr-2" /> Loading records...</div>
      ) : (
        <>
          
          {activeTab === 'products' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              
              <div className="lg:col-span-4 bg-brand-cream border-4 border-brand-charcoal p-6 rounded-2xl shadow-[4px_4px_0px_#1E1E22]">
                <h3 className="font-heading font-black text-sm uppercase text-brand-charcoal border-b-2 border-brand-charcoal pb-2 mb-4">
                  {editMode ? 'Modify Flavor' : 'Create Flavor'}
                </h3>
                
                <form onSubmit={handleProductSubmit} className="space-y-3 font-medium">
                  <div>
                    <label className="block text-[9px] font-black uppercase text-brand-charcoal">Name</label>
                    <input 
                      type="text" required value={name} onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white border-2 border-brand-charcoal p-2 text-xs font-bold rounded focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-black uppercase text-brand-charcoal">Description</label>
                    <textarea 
                      required value={description} onChange={(e) => setDescription(e.target.value)} rows={3}
                      className="w-full bg-white border-2 border-brand-charcoal p-2 text-xs font-bold rounded focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-black uppercase text-brand-charcoal">Price ($ / 4X)</label>
                      <input 
                        type="number" step="0.01" required value={price} onChange={(e) => setPrice(e.target.value)}
                        className="w-full bg-white border-2 border-brand-charcoal p-2 text-xs font-bold rounded focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-black uppercase text-brand-charcoal">Stock Qty</label>
                      <input 
                        type="number" required value={stock} onChange={(e) => setStock(e.target.value)}
                        className="w-full bg-white border-2 border-brand-charcoal p-2 text-xs font-bold rounded focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] font-black uppercase text-brand-charcoal">Flavor Category</label>
                    <select 
                      value={category} onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-white border-2 border-brand-charcoal p-2 text-xs font-bold rounded focus:outline-none"
                    >
                      <option value="Coffee-Tini">COFFEE-TINI</option>
                      <option value="Blackberry Spritz">BLACKBERRY SPRITZ</option>
                      <option value="Coming Soon">COMING SOON</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[9px] font-black uppercase text-brand-charcoal">Ingredients (Comma Separated)</label>
                    <input 
                      type="text" value={ingredientsInput} onChange={(e) => setIngredientsInput(e.target.value)}
                      className="w-full bg-white border-2 border-brand-charcoal p-2 text-xs font-bold rounded focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[8px] font-black uppercase text-brand-charcoal">ABV (%)</label>
                      <input 
                        type="text" value={abv} onChange={(e) => setAbv(e.target.value)}
                        className="w-full bg-white border-2 border-brand-charcoal p-2 text-xs font-bold rounded focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[8px] font-black uppercase text-brand-charcoal">Cals</label>
                      <input 
                        type="number" value={calories} onChange={(e) => setCalories(e.target.value)}
                        className="w-full bg-white border-2 border-brand-charcoal p-2 text-xs font-bold rounded focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[8px] font-black uppercase text-brand-charcoal">Sugar</label>
                      <input 
                        type="text" value={sugar} onChange={(e) => setSugar(e.target.value)}
                        className="w-full bg-white border-2 border-brand-charcoal p-2 text-xs font-bold rounded focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button 
                      type="submit"
                      className="flex-1 py-2.5 bg-brand-charcoal text-brand-cream text-xs font-black uppercase tracking-wider rounded border-2 border-brand-charcoal hover:bg-brand-coral hover:border-brand-coral transition-colors"
                    >
                      {editMode ? 'Update' : 'Create'}
                    </button>
                    {editMode && (
                      <button 
                        type="button" onClick={resetProductForm}
                        className="px-4 py-2.5 bg-white border-2 border-brand-charcoal text-brand-charcoal text-xs font-black uppercase rounded hover:bg-gray-200 transition-colors"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>

              
              <div className="lg:col-span-8 space-y-4">
                {products.length === 0 ? (
                  <p className="text-center font-bold text-gray-500">No flavors found in the catalog.</p>
                ) : (
                  <div className="border-4 border-brand-charcoal rounded-2xl overflow-hidden bg-white shadow-[4px_4px_0px_#1E1E22]">
                    <div className="overflow-x-auto w-full">
                      <table className="w-full text-left text-xs font-bold text-brand-charcoal min-w-[600px]">
                        <thead className="bg-brand-charcoal text-brand-cream font-heading uppercase text-[10px] tracking-wider border-b-2 border-brand-charcoal">
                          <tr>
                            <th className="p-4">Flavor name</th>
                            <th className="p-4">Category</th>
                            <th className="p-4 text-center">Stock</th>
                            <th className="p-4 text-right">Price</th>
                            <th className="p-4 text-center">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y-2 divide-brand-charcoal divide-opacity-10">
                          {products.map(prod => (
                            <tr key={prod._id} className="hover:bg-brand-cream/30">
                              <td className="p-4 font-black">{prod.name}</td>
                              <td className="p-4 uppercase">{prod.category}</td>
                              <td className={`p-4 text-center ${prod.stock === 0 ? 'text-brand-coral font-black' : 'font-mono'}`}>
                                {prod.stock === 0 ? 'OUT OF STOCK' : prod.stock}
                              </td>
                              <td className="p-4 text-right font-mono">${prod.price.toFixed(2)}</td>
                              <td className="p-4">
                                <div className="flex justify-center items-center space-x-2">
                                  <button 
                                    onClick={() => handleEditInit(prod)}
                                    className="p-1.5 bg-brand-cream text-brand-charcoal border border-brand-charcoal rounded hover:bg-brand-charcoal hover:text-brand-cream transition-colors"
                                    title="Edit Flavor"
                                  >
                                    <Edit2 size={12} />
                                  </button>
                                  <button 
                                    onClick={() => handleDelete(prod._id)}
                                    className="p-1.5 bg-red-50 text-brand-coral border border-brand-coral rounded hover:bg-brand-coral hover:text-white transition-colors"
                                    title="Delete Flavor"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

            </div>
          )}

          
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="text-center py-12 bg-white border-4 border-brand-charcoal border-dashed rounded-2xl">
                  <p className="font-bold text-gray-500">No client transactions recorded yet.</p>
                </div>
              ) : (
                <div className="border-4 border-brand-charcoal rounded-2xl overflow-hidden bg-white shadow-[4px_4px_0px_#1E1E22]">
                  <div className="overflow-x-auto w-full">
                    <table className="w-full text-left text-xs font-bold text-brand-charcoal min-w-[800px]">
                      <thead className="bg-brand-charcoal text-brand-cream font-heading uppercase text-[10px] tracking-wider">
                        <tr>
                          <th className="p-4">Order ID</th>
                          <th className="p-4">Customer Name</th>
                          <th className="p-4">Purchased Items</th>
                          <th className="p-4 text-right">Grand Total</th>
                          <th className="p-4 text-center">Fulfillment Status</th>
                          <th className="p-4 text-center">Dispatch Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y-2 divide-brand-charcoal divide-opacity-10">
                        {orders.map(order => (
                          <tr key={order._id} className="hover:bg-brand-cream/30">
                            <td className="p-4 font-mono text-[10px]">{order._id}</td>
                            <td className="p-4 uppercase">{order.userName || 'GUEST USER'}</td>
                            <td className="p-4">
                              <ul className="list-disc pl-4 space-y-0.5">
                                {order.items.map((item, idx) => (
                                  <li key={idx} className="uppercase font-semibold">
                                    {item.name} <span className="text-brand-coral font-black">x{item.quantity}</span>
                                  </li>
                                ))}
                              </ul>
                            </td>
                            <td className="p-4 text-right font-mono text-brand-coral">${order.totalPrice.toFixed(2)}</td>
                            <td className="p-4 text-center">
                              <span className={`inline-block px-2.5 py-1 text-[9px] font-black uppercase tracking-wider rounded border ${
                                order.status === 'Delivered' ? 'bg-green-100 text-brand-mint border-brand-mint' :
                                order.status === 'Shipped' ? 'bg-blue-100 text-brand-blue border-brand-blue' :
                                'bg-yellow-100 text-yellow-600 border-yellow-500'
                              }`}>
                                {order.status}
                              </span>
                            </td>
                            <td className="p-4">
                              <div className="flex justify-center gap-1">
                                {order.status === 'Pending' && (
                                  <button 
                                    onClick={() => handleStatusChange(order._id, 'Shipped')}
                                    className="px-2.5 py-1 bg-brand-blue text-white rounded text-[10px] uppercase font-black tracking-wider hover:opacity-90 transition-opacity"
                                  >
                                    Mark Shipped
                                  </button>
                                )}
                                {order.status === 'Shipped' && (
                                  <button 
                                    onClick={() => handleStatusChange(order._id, 'Delivered')}
                                    className="px-2.5 py-1 bg-brand-mint text-white rounded text-[10px] uppercase font-black tracking-wider hover:opacity-90 transition-opacity flex items-center gap-1"
                                  >
                                    <Check size={10} />
                                    <span>Mark Delivered</span>
                                  </button>
                                )}
                                {order.status === 'Delivered' && (
                                  <span className="text-gray-400 font-mono text-[9px] uppercase">COMPLETE</span>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}

    </div>
  );
};
export default AdminDash;
