import { useState, useEffect } from "react";
import { ArrowLeft, Check, Truck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { placeOrder } from "../store/slices/orderSlice";
import CourierPartners from "../components/Home/CourierPartners";

const Payment = () => {
  const { authUser } = useSelector((state) => state.auth);
  const navigateTo = useNavigate();

  useEffect(() => {
    if (!authUser) {
      navigateTo("/products");
    }
  }, [authUser, navigateTo]);

  if (!authUser) return null;

  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart?.cart || []);
  const { orderStep } = useSelector((state) => state.order);
  const [shippingDetails, setShippingDetails] = useState({
    fullName: "",
    state: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    country: "Pakistan"

  });
  const total = cart.reduce(
    (sum, item) => sum + (item.product?.price || 0) * (item.quantity || 0),
    0
  );
  let totalWithTax = total + total * 0.18;
  if (total > 50) {
    totalWithTax += 2;
  }

  const handlePlaceOrder = (e) => {
    if (e) e.preventDefault();
    const orderData = {
      full_name: shippingDetails.fullName,
      state: shippingDetails.state,
      city: shippingDetails.city,
      country: shippingDetails.country,
      address: shippingDetails.address,
      pincode: shippingDetails.zipCode,
      phone: shippingDetails.phone,
      orderedItems: cart,
      paymentMethod: "COD",
      paymentInfo: "Cash On Delivery"
    };

    dispatch(placeOrder(orderData));
  };
  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center glass-panel max-w-md">
          <h1 className="text-3xl font-bold text-foreground mb-4">
            No items in Cart.
          </h1>
          <p className="text-muted-foreground mb-8">
            Add some items to your cart before processing to checkout.
          </p>
          <Link to={"/products"} className="inline-flex items-center space-x-2 px-5 py-3 rounded-lg text-primary-foreground gradient-primary hover:glow-on-hover animate-smooth font-semibold">
            Browse Products
          </Link>
        </div>
      </div>
    )
  }
  return (
    <>
      <div className="min-h-screen pt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex items-center space-x-4 mb-8">
              <Link to={"/cart"} className="p-2 glass-card hover:glow-on-hover animate-smooth" aria-label="Back to cart">
                <ArrowLeft className="w-5 h-5 text-primary" />
              </Link>
            </div>
            {/* Progress Steps */}
            <div className="flex items-center justify-center mb-8 sm:mb-12">
              <div className="flex items-center space-x-2 sm:space-x-4">
                {/* Step 1 */}
                <div className={`flex items-center space-x-2 ${orderStep > 1 ? "text-primary" : "text-muted-foreground"}`}>
                  
                  <span className="font-medium text-sm sm:text-base">Details & Order Confirmation</span>
                </div>
                <div className={`w-8 sm:w-12 h-0 ${orderStep >= 2 ? "bg-primary" : "bg-border"}`} />

                
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
              {/* Form Section */}
              <div className="lg:col-span-2">
                {orderStep === 1 ? (
                  /* Step 1 : User Details */
                  <form onSubmit={handlePlaceOrder} className="glass-panel p-6">
                    <h2 className="text-xl font-semibold text-foreground mb-4">Shipping Information</h2>
                    <p className="text-sm text-muted-foreground mb-6">Payment Method: Cash On Delivery (COD) only</p>
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={shippingDetails.fullName}
                        onChange={(e) => { setShippingDetails({ ...shippingDetails, fullName: e.target.value }) }}
                        className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">State *</label>
                        <select
                          value={shippingDetails.state}
                          onChange={(e) => { setShippingDetails({ ...shippingDetails, state: e.target.value }); }}
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        >
                          <option value="">Select State</option>
                          <option value="karachi">Karachi</option>
                          <option value="Sindh">Sindh</option>
                          <option value="Balochistan">Balochistan</option>
                          <option value="Khyber Pakhtunkhwa">Khyber Pakhtunkhwa (KPK)</option>
                          <option value="Islamabad Capital Territory">Islamabad Capital Territory</option>
                          <option value="Azad Jammu And Kashmir (AJK)">Azad Jammu And Kashmir (AJK)</option>
                          <option value="Gilgit Baltistan (GB)">Gilgit Baltistan (GB)</option>
                          <option value="Punjab">Punjab</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Phone *</label>
                        <input
                          type="tel"
                          required
                          value={shippingDetails.phone}
                          onChange={(e) => { setShippingDetails({ ...shippingDetails, phone: e.target.value }) }}
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        />
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-foreground mb-2">Address *</label>
                      <input
                        type="text"
                        required
                        value={shippingDetails.address}
                        onChange={(e) => { setShippingDetails({ ...shippingDetails, address: e.target.value }) }}
                        className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">City *</label>
                        <input
                          type="text"
                          required
                          value={shippingDetails.city}
                          onChange={(e) => { setShippingDetails({ ...shippingDetails, city: e.target.value }) }}
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Zip Code *</label>
                        <input
                          type="text"
                          required
                          value={shippingDetails.zipCode}
                          onChange={(e) => { setShippingDetails({ ...shippingDetails, zipCode: e.target.value }) }}
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Country *</label>
                        <select
                          value={shippingDetails.country}
                          onChange={(e) => { setShippingDetails({ ...shippingDetails, country: e.target.value }); }}
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        >
                          <option value="Pakistan">Pakistan</option>
                        </select>
                      </div>
                    </div>
                    <button type="submit" className="w-full py-3 gradient-primary text-primary-foreground rounded-lg hover:glow-on-hover animate-smooth font-semibold">Place Order</button>
                  </form>
                ) : (
                  /* Step 2 : Order Confirmation */
                  <div className="glass-panel p-6">
                    <div className="text-center py-8">
                      <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                        <Check className="w-10 h-10 text-green-500" />
                      </div>
                      <h2 className="text-2xl font-semibold text-foreground mb-4">Order Placed Successfully!</h2>
                      <p className="text-muted-foreground mb-6">Your order has been placed with Cash On Delivery.</p>
                      <div className="bg-secondary/50 border border-border rounded-lg p-6 mb-6 text-left">
                        <h3 className="font-semibold text-foreground mb-4">Order Details</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Payment Method:</span>
                            <span className="text-foreground">Cash On Delivery</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Total Amount:</span>
                            <span className="text-primary font-semibold">${totalWithTax.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Delivery Address:</span>
                            <span className="text-foreground text-right">{shippingDetails.address}, {shippingDetails.city}, {shippingDetails.state}</span>
                          </div>
                        </div>
                      </div>
                      <Link
                        to="/orders"
                        className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg text-primary-foreground gradient-primary hover:glow-on-hover animate-smooth font-semibold"
                      >
                        View My Orders
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="glass-panel sticky top-24 p-6">
                  <h2 className="text-xl font-semibold text-foreground mb-6">Order Summary</h2>
                  <div className="space-y-4 mb-6">
                    {cart.map(item => (
                      <div key={item.product.id} className="flex items-center space-x-3">
                        <img
                          src={item.product.images[0]?.url}
                          alt={item.product.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{item.product.name}</p>
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-xs font-semibold">Rs. {Math.round(Number(item.product.price) * item.quantity)}</p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 border-t border-[hsla(var(--glass-border))] pt-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>Rs. {Math.round(total)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-green-500">{totalWithTax >= 50 ? "Free" : "Rs. 3"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tax</span>
                      <span>Rs. {(total * 0.18).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-semibold text-lg pt-2 border-t border-[hsla(var(--glass-border))]">
                      <span>Total</span>
                      <span className="text-primary">Rs. {totalWithTax.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Courier Partners Section */}
          <CourierPartners />
        </div>
      </div>
    </>
  );
};

export default Payment;
