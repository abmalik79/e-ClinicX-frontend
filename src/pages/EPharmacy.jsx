import React, { useState, useEffect } from 'react';
import Layout from '../Components/Layout';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const EPharmacy = () => {
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [prescription, setPrescription] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  
  // State for products from backend
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products from backend on component mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:3002/pharmacy/products');
      
      if (response.data.success) {
        const fetchedProducts = response.data.products;
        setProducts(fetchedProducts);
        
        // Set featured products (first 4 or top rated)
        setFeaturedProducts(fetchedProducts.slice(0, 4));
        
        // Generate categories from fetched products
        const categoryMap = {};
        fetchedProducts.forEach(product => {
          if (!categoryMap[product.category]) {
            categoryMap[product.category] = {
              id: product.category,
              name: getCategoryName(product.category),
              icon: getCategoryIcon(product.category),
              count: 1
            };
          } else {
            categoryMap[product.category].count++;
          }
        });
        
        const categoriesArray = [
          { id: 'all', name: 'All Products', icon: 'bi-grid', count: fetchedProducts.length },
          ...Object.values(categoryMap)
        ];
        setCategories(categoriesArray);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      showNotification('Failed to load products', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Helper function to get category display name
  const getCategoryName = (categoryId) => {
    const names = {
      'otc': 'Over the Counter',
      'prescription': 'Prescription Drugs',
      'wellness': 'Wellness',
      'healthcare': 'Healthcare Devices',
      'personal': 'Personal Care',
      'baby': 'Baby Care',
      'ayurvedic': 'Ayurvedic'
    };
    return names[categoryId] || categoryId;
  };

  // Helper function to get category icon
  const getCategoryIcon = (categoryId) => {
    const icons = {
      'otc': 'bi-box',
      'prescription': 'bi-capsule',
      'wellness': 'bi-tree',
      'healthcare': 'bi-heart-pulse',
      'personal': 'bi-droplet',
      'baby': 'bi-baby',
      'ayurvedic': 'bi-flower1'
    };
    return icons[categoryId] || 'bi-grid';
  };

  // Filter products based on search and category
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Show notification
  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  // Add to cart
  const addToCart = (product) => {
    // Check if product already in cart
    const existingItem = cart.find(item => item._id === product._id);
    if (existingItem) {
      showNotification(`${product.name} is already in your cart!`, 'info');
      return;
    }
    
    setCart([...cart, { ...product, cartId: Date.now(), quantity: 1 }]);
    showNotification(`${product.name} added to cart!`, 'success');
  };

  // Remove from cart
  const removeFromCart = (cartId, productName) => {
    setCart(cart.filter(item => item.cartId !== cartId));
    showNotification(`${productName} removed from cart`, 'info');
  };

  // Update quantity
  const updateQuantity = (cartId, newQuantity) => {
    if (newQuantity < 1) return;
    setCart(cart.map(item => 
      item.cartId === cartId 
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  // Calculate cart total
  const cartTotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const cartItemsCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  // Handle prescription upload
  const handlePrescriptionUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPrescription(file);
      showNotification('Prescription uploaded successfully! Our pharmacist will verify it shortly.', 'success');
    }
  };

  // Handle checkout
  const handleCheckout = async () => {
    if (!token) {
      showNotification('Please login to proceed with checkout', 'error');
      navigate('/login');
      return;
    }

    if (cart.length === 0) {
      showNotification('Your cart is empty', 'error');
      return;
    }

    // Check for prescription items
    const hasPrescriptionItems = cart.some(item => item.requiresPrescription);
    if (hasPrescriptionItems && !prescription) {
      showNotification('Please upload a prescription for prescription items', 'error');
      return;
    }

    setCheckoutLoading(true);

    try {
      // Create order in backend - using actual MongoDB IDs
      const orderResponse = await axios.post(
        'http://localhost:3002/pharmacy/create-order',
        {
          items: cart.map(item => ({
            productId: item._id, // This is now the real MongoDB ID
            name: item.name,
            price: item.price,
            quantity: item.quantity || 1,
            prescription: item.requiresPrescription || false
          })),
          total: cartTotal,
          prescriptionUploaded: !!prescription,
          shippingAddress: {
            fullName: user?.name || 'Customer',
            phone: user?.phone || '03001234567',
            addressLine1: 'Default Address',
            city: 'Karachi',
            province: 'Sindh',
            postalCode: '75000'
          }
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (orderResponse.data.success) {
        // Create Stripe checkout session
        const paymentResponse = await axios.post(
          'http://localhost:3002/pharmacy/create-checkout-session',
          { 
            orderId: orderResponse.data.orderId,
            amount: cartTotal,
            items: cart.map(item => ({
              name: item.name,
              price: item.price,
              quantity: item.quantity || 1
            }))
          },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (paymentResponse.data.url) {
          // Open Stripe in new tab
          window.open(paymentResponse.data.url, '_blank');
          showNotification('Payment page opened in a new tab. Complete payment to confirm your order.', 'success');
          // Clear cart after successful payment initiation
          setCart([]);
          setShowCart(false);
        }
      }
    } catch (err) {
      console.error('Checkout error:', err);
      showNotification(err.response?.data?.message || 'Checkout failed. Please try again.', 'error');
    } finally {
      setCheckoutLoading(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <Layout>
        <div className="text-center py-5">
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading products...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Notification Toast */}
      {notification.show && (
        <div className="position-fixed top-0 end-0 p-3" style={{ zIndex: 9999 }}>
          <div className={`toast show align-items-center text-white bg-${notification.type} border-0`} role="alert">
            <div className="d-flex">
              <div className="toast-body">
                <i className={`bi ${
                  notification.type === 'success' ? 'bi-check-circle-fill' : 
                  notification.type === 'error' ? 'bi-exclamation-triangle-fill' : 'bi-info-circle-fill'
                } me-2`}></i>
                {notification.message}
              </div>
              <button type="button" className="btn-close btn-close-white me-2 m-auto" onClick={() => setNotification({ show: false })}></button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section with Search */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%)' }}>
        <div className="container py-4">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h1 className="display-4 fw-bold mb-3" style={{ color: '#1a1a2e' }}>
                Your <span style={{ color: '#4da32b' }}>Health</span>, Our Priority
              </h1>
              <p className="lead mb-4" style={{ color: '#555' }}>
                Get authentic medicines delivered to your doorstep. Upload prescription, 
                order online, and save up to 25% on every purchase.
              </p>
              
              {/* Search Bar */}
              <div className="input-group mb-3 shadow-sm" style={{ maxWidth: '500px' }}>
                <span className="input-group-text bg-white border-end-0" style={{ borderColor: '#4da32b' }}>
                  <i className="bi bi-search text-success"></i>
                </span>
                <input
                  type="text"
                  className="form-control form-control-lg border-start-0"
                  placeholder="Search medicines, brands, or categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ borderColor: '#4da32b' }}
                />
                <button 
                  className="btn btn-success px-4" 
                  style={{ backgroundColor: '#4da32b' }}
                  onClick={() => showNotification(`Found ${filteredProducts.length} products`, 'info')}
                >
                  Search
                </button>
              </div>

              {/* Quick Stats */}
              <div className="d-flex flex-wrap gap-4 mt-4">
                <div>
                  <h3 className="fw-bold text-success mb-0">{products.length}+</h3>
                  <small className="text-muted">Products</small>
                </div>
                <div>
                  <h3 className="fw-bold text-success mb-0">100%</h3>
                  <small className="text-muted">Authentic</small>
                </div>
                <div>
                  <h3 className="fw-bold text-success mb-0">2 Hr</h3>
                  <small className="text-muted">Delivery*</small>
                </div>
              </div>
            </div>
            
            <div className="col-lg-6">
              <div className="card border-0 shadow-lg bg-white">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-3">
                    <i className="bi bi-file-text text-success me-2"></i>
                    Upload Prescription
                  </h5>
                  <p className="text-muted small mb-3">
                    Upload your doctor's prescription and we'll deliver the medicines to your doorstep.
                  </p>
                  
                  <div className="upload-area p-4 text-center rounded-3 mb-3" style={{ 
                    border: '2px dashed #4da32b',
                    backgroundColor: '#f8fff8',
                    cursor: 'pointer'
                  }}>
                    <input
                      type="file"
                      id="prescription"
                      className="d-none"
                      accept=".jpg,.jpeg,.png,.pdf"
                      onChange={handlePrescriptionUpload}
                    />
                    <label htmlFor="prescription" style={{ cursor: 'pointer' }}>
                      <i className="bi bi-cloud-upload fs-1 text-success"></i>
                      <p className="mb-1 fw-semibold">Click to upload or drag and drop</p>
                      <small className="text-muted">Supports: JPG, PNG, PDF (Max 10MB)</small>
                    </label>
                  </div>
                  
                  {prescription && (
                    <div className="alert alert-success py-2 mb-3">
                      <i className="bi bi-check-circle-fill me-2"></i>
                      <small>{prescription.name} uploaded</small>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold">Shop by Category</h3>
          </div>
          
          <div className="row g-3">
            {categories.map((category, index) => (
              <div className="col-6 col-md-4 col-lg-3" key={index}>
                <div 
                  className={`card h-100 border-0 shadow-sm category-card ${selectedCategory === category.id ? 'selected' : ''}`}
                  onClick={() => setSelectedCategory(category.id)}
                  style={{ 
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    border: selectedCategory === category.id ? '2px solid #4da32b' : 'none',
                    backgroundColor: selectedCategory === category.id ? '#f0fff0' : 'white'
                  }}
                >
                  <div className="card-body text-center p-3 p-md-4">
                    <div className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center mx-auto mb-3" 
                         style={{ width: '50px', height: '50px' }}>
                      <i className={`bi ${category.icon} fs-4 text-success`}></i>
                    </div>
                    <h6 className="fw-bold mb-1 small">{category.name}</h6>
                    <small className="text-muted">{category.count} items</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h3 className="fw-bold">Featured Products</h3>
            </div>
            
            <div className="row g-4">
              {featuredProducts.map((product) => (
                <div className="col-md-6 col-lg-3" key={product._id}>
                  <div className="card h-100 border-0 shadow-sm product-card">
                    {product.discount > 0 && (
                      <div className="position-absolute top-0 start-0 m-3">
                        <span className="badge bg-danger">{product.discount}% OFF</span>
                      </div>
                    )}
                    {product.requiresPrescription && (
                      <div className="position-absolute top-0 end-0 m-3">
                        <span className="badge bg-warning text-dark">
                          <i className="bi bi-file-text me-1"></i>Rx
                        </span>
                      </div>
                    )}
                    <div className="card-body p-3 p-md-4">
                      <div className="text-center mb-3">
                        <span className="display-4">{product.images?.[0] || '💊'}</span>
                      </div>
                      <h6 className="fw-bold mb-1">{product.name}</h6>
                      <small className="text-muted d-block mb-2">{product.brand}</small>
                      
                      <div className="d-flex align-items-center mb-2">
                        <i className="bi bi-star-fill text-warning me-1"></i>
                        <span className="fw-semibold">{product.rating}</span>
                        <small className="text-muted ms-1">({product.reviews})</small>
                      </div>
                      
                      <div className="d-flex align-items-center mb-3">
                        <h5 className="fw-bold text-success mb-0">Rs.{product.price}</h5>
                        {product.mrp && (
                          <small className="text-muted text-decoration-line-through ms-2">
                            Rs.{product.mrp}
                          </small>
                        )}
                      </div>
                      
                      <button 
                        className="btn btn-success w-100"
                        style={{ backgroundColor: '#4da32b' }}
                        onClick={() => addToCart(product)}
                        disabled={!product.inStock}
                      >
                        <i className="bi bi-cart-plus me-2"></i>
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Products */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            {/* Products Grid */}
            <div className="col-lg-12">
              {/* Results Info */}
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-3">
                <p className="mb-0">
                  Showing <span className="fw-bold">{filteredProducts.length}</span> products
                </p>
              </div>
              
              {/* Products Grid */}
              <div className="row g-4">
                {filteredProducts.map((product) => (
                  <div className="col-md-6 col-lg-4 col-xl-3" key={product._id}>
                    <div className="card h-100 border-0 shadow-sm product-card">
                      {product.discount > 0 && (
                        <div className="position-absolute top-0 start-0 m-3">
                          <span className="badge bg-danger">{product.discount}% OFF</span>
                        </div>
                      )}
                      {product.requiresPrescription && (
                        <div className="position-absolute top-0 end-0 m-3">
                          <span className="badge bg-warning text-dark">Rx</span>
                        </div>
                      )}
                      <div className="card-body p-3">
                        <div className="text-center mb-3">
                          <span className="display-6">{product.images?.[0] || '💊'}</span>
                        </div>
                        <h6 className="fw-bold mb-1">{product.name}</h6>
                        <small className="text-muted d-block mb-2">{product.brand}</small>
                        
                        <div className="d-flex align-items-center mb-2">
                          <i className="bi bi-star-fill text-warning me-1 small"></i>
                          <span className="small fw-semibold">{product.rating}</span>
                          <small className="text-muted ms-1">({product.reviews})</small>
                        </div>
                        
                        <div className="d-flex align-items-center mb-2">
                          <i className="bi bi-truck text-success me-1 small"></i>
                          <small className="text-muted">{product.deliveryInfo}</small>
                        </div>
                        
                        <div className="d-flex align-items-center justify-content-between mb-3">
                          <div>
                            <h6 className="fw-bold text-success mb-0">Rs.{product.price}</h6>
                            {product.mrp && (
                              <small className="text-muted text-decoration-line-through">
                                Rs.{product.mrp}
                              </small>
                            )}
                          </div>
                          {product.inStock ? (
                            <small className="text-success">
                              <i className="bi bi-check-circle-fill me-1"></i>
                              In Stock
                            </small>
                          ) : (
                            <small className="text-danger">Out of Stock</small>
                          )}
                        </div>
                        
                        <button 
                          className="btn btn-success w-100"
                          style={{ backgroundColor: '#4da32b' }}
                          onClick={() => addToCart(product)}
                          disabled={!product.inStock}
                        >
                          <i className="bi bi-cart-plus me-2"></i>
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row g-4">
            <div className="col-md-3 col-6">
              <div className="text-center">
                <div className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center mx-auto mb-3" 
                     style={{ width: '70px', height: '70px' }}>
                  <i className="bi bi-truck fs-2 text-success"></i>
                </div>
                <h6 className="fw-bold">Free Delivery</h6>
                <small className="text-muted">On orders above Rs.1000</small>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="text-center">
                <div className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center mx-auto mb-3" 
                     style={{ width: '70px', height: '70px' }}>
                  <i className="bi bi-shield-check fs-2 text-success"></i>
                </div>
                <h6 className="fw-bold">100% Authentic</h6>
                <small className="text-muted">Genuine products guaranteed</small>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="text-center">
                <div className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center mx-auto mb-3" 
                     style={{ width: '70px', height: '70px' }}>
                  <i className="bi bi-clock-history fs-2 text-success"></i>
                </div>
                <h6 className="fw-bold">Express Delivery</h6>
                <small className="text-muted">2 hours in select cities</small>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="text-center">
                <div className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center mx-auto mb-3" 
                     style={{ width: '70px', height: '70px' }}>
                  <i className="bi bi-headset fs-2 text-success"></i>
                </div>
                <h6 className="fw-bold">24/7 Support</h6>
                <small className="text-muted">Pharmacist consultation</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cart Sidebar */}
      <div className={`offcanvas offcanvas-end ${showCart ? 'show' : ''}`} 
           style={{ visibility: showCart ? 'visible' : 'hidden' }}>
        <div className="offcanvas-header" style={{ backgroundColor: '#4da32b', color: 'white' }}>
          <h5 className="offcanvas-title">
            <i className="bi bi-cart me-2"></i>
            Your Cart ({cartItemsCount})
          </h5>
          <button type="button" className="btn-close btn-close-white" onClick={() => setShowCart(false)}></button>
        </div>
        <div className="offcanvas-body">
          {cart.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-cart-x display-1 text-muted"></i>
              <p className="mt-3">Your cart is empty</p>
              <button className="btn btn-success" onClick={() => setShowCart(false)}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.cartId} className="d-flex align-items-center mb-3 pb-3 border-bottom">
                  <span className="fs-2 me-3">{item.images?.[0] || '💊'}</span>
                  <div className="flex-grow-1">
                    <h6 className="fw-bold mb-0">{item.name}</h6>
                    <small className="text-muted">{item.brand}</small>
                    
                    {/* Quantity Controls */}
                    <div className="d-flex align-items-center mt-2">
                      <button 
                        className="btn btn-sm btn-outline-success px-2" 
                        onClick={() => updateQuantity(item.cartId, (item.quantity || 1) - 1)}
                      >
                        -
                      </button>
                      <span className="mx-2">{item.quantity || 1}</span>
                      <button 
                        className="btn btn-sm btn-outline-success px-2" 
                        onClick={() => updateQuantity(item.cartId, (item.quantity || 1) + 1)}
                      >
                        +
                      </button>
                    </div>
                    
                    <div className="d-flex justify-content-between align-items-center mt-2">
                      <span className="fw-bold text-success">Rs.{item.price * (item.quantity || 1)}</span>
                      <button className="btn btn-sm text-danger" onClick={() => removeFromCart(item.cartId, item.name)}>
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="mt-4">
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal:</span>
                  <span className="fw-bold">Rs.{cartTotal}</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span>Delivery:</span>
                  <span className="fw-bold text-success">Free</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-4">
                  <span className="fw-bold">Total:</span>
                  <span className="fw-bold text-success fs-5">Rs.{cartTotal}</span>
                </div>
                
                <button 
                  className="btn btn-success w-100 py-3 mb-2" 
                  style={{ backgroundColor: '#4da32b' }}
                  onClick={handleCheckout}
                  disabled={checkoutLoading}
                >
                  {checkoutLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-lock-fill me-2"></i>
                      Proceed to Checkout
                    </>
                  )}
                </button>
                <button className="btn btn-outline-success w-100 py-2" onClick={() => setShowCart(false)}>
                  Continue Shopping
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Cart Toggle Button */}
      <button 
        className="btn btn-success rounded-circle position-fixed bottom-0 end-0 m-4 shadow-lg"
        style={{ width: '60px', height: '60px', backgroundColor: '#4da32b', zIndex: 1000 }}
        onClick={() => setShowCart(true)}
      >
        <i className="bi bi-cart fs-4"></i>
        {cartItemsCount > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {cartItemsCount}
          </span>
        )}
      </button>
    </Layout>
  );
};

export default EPharmacy;