import React, { useEffect, useState } from 'react';
import Layout from '../Components/Layout';
import axios from 'axios';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PharmacySuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const orderId = searchParams.get('orderId');

  useEffect(() => {
    if (!orderId) {
      navigate('/pharmacy');
      return;
    }

    fetchOrderDetails();
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      // Call backend to get order details
      const response = await axios.get(
        `http://localhost:3002/pharmacy/payment-success?orderId=${orderId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      console.log('Order details:', response.data);
      
      if (response.data.success) {
        setOrder(response.data.order);
      } else {
        setError(response.data.message || 'Failed to load order');
      }
    } catch (err) {
      console.error('Error fetching order:', err);
      setError(err.response?.data?.message || 'Failed to load order details');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const formatEstimatedDelivery = () => {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <Layout>
        <div className="container py-5 text-center">
          <div className="spinner-border text-success" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading your order details...</p>
        </div>
      </Layout>
    );
  }

  if (error || !order) {
    return (
      <Layout>
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="card border-0 shadow-lg">
                <div className="card-body p-5 text-center">
                  <div className="mb-4">
                    <div className="bg-danger bg-opacity-10 rounded-circle d-inline-flex p-4">
                      <i className="bi bi-exclamation-triangle-fill text-danger" style={{ fontSize: '3rem' }}></i>
                    </div>
                  </div>
                  <h3 className="fw-bold mb-3">Order Not Found</h3>
                  <p className="text-muted mb-4">{error || 'Unable to load order details'}</p>
                  <button 
                    className="btn btn-success px-5 py-3"
                    onClick={() => navigate('/pharmacy')}
                  >
                    <i className="bi bi-arrow-left me-2"></i>
                    Back to Pharmacy
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Success Header */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%)' }}>
        <div className="container py-4">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <div className="mb-4">
                <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex p-4">
                  <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '4rem' }}></i>
                </div>
              </div>
              <h1 className="display-5 fw-bold mb-3" style={{ color: '#1a1a2e' }}>
                Order Confirmed! 
              </h1>
              <p className="lead mb-0" style={{ color: '#555' }}>
                Thank you for your purchase. Your order has been placed successfully.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Order Details */}
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              {/* Main Card */}
              <div className="card border-0 shadow-lg mb-4">
                <div className="card-body p-4 p-lg-5">
                  {/* Tracking Steps */}
                  <div className="d-flex justify-content-between mb-5 position-relative">
                    {[
                      { icon: 'bi-cart-check', label: 'Order Placed' },
                      { icon: 'bi-check-circle', label: 'Confirmed' },
                      { icon: 'bi-box-seam', label: 'Processing' },
                      { icon: 'bi-truck', label: 'Shipped' },
                      { icon: 'bi-house-door', label: 'Delivered' }
                    ].map((step, index) => (
                      <div key={step.label} className="text-center" style={{ flex: 1, zIndex: 2 }}>
                        <div className={`rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2 
                          ${index <= 1 ? 'bg-success text-white' : 'bg-light text-muted'}`}
                          style={{ width: '45px', height: '45px' }}>
                          <i className={`bi ${step.icon}`}></i>
                        </div>
                        <small className={`fw-bold ${index <= 1 ? 'text-success' : 'text-muted'}`}>
                          {step.label}
                        </small>
                      </div>
                    ))}
                    {/* Progress Line */}
                    <div className="position-absolute top-0 start-0 mt-3" style={{ width: '100%', zIndex: 1 }}>
                      <div className="progress" style={{ height: '3px' }}>
                        <div className="progress-bar bg-success" style={{ width: '40%' }}></div>
                      </div>
                    </div>
                  </div>

                  {/* Order Info */}
                  <div className="text-center mb-4">
                    <h4 className="fw-bold">Order #{order.id || order.orderId}</h4>
                    <p className="text-muted">Placed on {formatDate(order.createdAt)}</p>
                  </div>

                  {/* Status Badges */}
                  <div className="row g-3 mb-4">
                    <div className="col-md-6">
                      <div className="bg-light p-3 rounded-3">
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="text-muted">Order Status:</span>
                          <span className="badge bg-success bg-opacity-10 text-success px-3 py-2">
                            <i className="bi bi-check-circle-fill me-1"></i>
                            {order.status?.toUpperCase() || 'CONFIRMED'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="bg-light p-3 rounded-3">
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="text-muted">Payment Status:</span>
                          <span className="badge bg-success text-white px-3 py-2">
                            <i className="bi bi-lock-fill me-1"></i>
                            {order.paymentStatus?.toUpperCase() || 'PAID'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Items List */}
                  <h5 className="fw-bold mb-3">Order Items</h5>
                  <div className="bg-light rounded-4 p-4 mb-4">
                    {order.items && order.items.map((item, index) => (
                      <div key={index} className="d-flex align-items-center mb-3 pb-3 border-bottom">
                        <span className="fs-1 me-3">{item.image || '💊'}</span>
                        <div className="flex-grow-1">
                          <h6 className="fw-bold mb-1">{item.name}</h6>
                          <div className="d-flex justify-content-between align-items-center">
                            <span className="text-muted">Qty: {item.quantity}</span>
                            <span className="fw-bold text-success">Rs. {item.price * item.quantity}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {/* Totals */}
                    <div className="mt-3">
                      <div className="d-flex justify-content-between mb-2">
                        <span>Subtotal:</span>
                        <span className="fw-bold">Rs. {order.total}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-2">
                        <span>Delivery:</span>
                        <span className="text-success fw-bold">Free</span>
                      </div>
                      <hr />
                      <div className="d-flex justify-content-between">
                        <span className="fw-bold fs-5">Total:</span>
                        <span className="fw-bold fs-5 text-success">Rs. {order.total}</span>
                      </div>
                    </div>
                  </div>

                  {/* Shipping Address */}
                  {order.shippingAddress && (
                    <div className="bg-light p-4 rounded-4 mb-4">
                      <h6 className="fw-bold mb-3">
                        <i className="bi bi-geo-alt text-success me-2"></i>
                        Shipping Address
                      </h6>
                      <p className="mb-1 fw-medium">{order.shippingAddress.fullName}</p>
                      <p className="mb-1 text-muted">{order.shippingAddress.phone}</p>
                      <p className="mb-0 text-muted">
                        {order.shippingAddress.addressLine1}, {order.shippingAddress.city}, 
                        {order.shippingAddress.province} - {order.shippingAddress.postalCode}
                      </p>
                    </div>
                  )}

                  {/* Estimated Delivery */}
                  <div className="text-center p-4 bg-success bg-opacity-10 rounded-4">
                    <i className="bi bi-truck text-success fs-2"></i>
                    <h6 className="fw-bold mt-2 mb-1">Estimated Delivery</h6>
                    <p className="text-success mb-0">{formatEstimatedDelivery()}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="text-center mt-5">
                    <div className="d-flex justify-content-center gap-3 flex-wrap">
                      <button 
                        className="btn btn-outline-success btn-lg px-5 py-3"
                        onClick={() => navigate('/e-pharmacy')}
                      >
                        <i className="bi bi-bag me-2"></i>
                        Continue Shopping
                      </button>
                      {/* <button 
                        className="btn btn-success btn-lg px-5 py-3"
                        onClick={() => navigate('/my-orders')}
                      >
                        <i className="bi bi-box me-2"></i>
                        Track Order
                      </button> */}
                    </div>
                    
                    <p className="text-muted mt-4 small">
                      <i className="bi bi-envelope me-1"></i>
                      A confirmation email has been sent to your registered email address
                    </p>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="row g-3">
                {[
                  { icon: 'bi-shield-check', title: 'Secure Payment', desc: 'Your transaction is secure' },
                  { icon: 'bi-truck', title: 'Free Delivery', desc: 'On orders above Rs. 1000' },
                  { icon: 'bi-arrow-repeat', title: 'Easy Returns', desc: '7-day return policy' }
                ].map((badge, index) => (
                  <div className="col-md-4" key={index}>
                    <div className="bg-white p-3 rounded-3 text-center shadow-sm">
                      <i className={`bi ${badge.icon} text-success fs-3`}></i>
                      <h6 className="fw-bold mt-2 mb-0">{badge.title}</h6>
                      <small className="text-muted">{badge.desc}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PharmacySuccess;