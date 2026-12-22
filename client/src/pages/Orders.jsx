import React, { useEffect, useState } from "react";
import { Filter, Package, Truck, CheckCircle, XCircle } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchMyOrders } from "../store/slices/orderSlice";

const Orders = () => {
  const [statusFilter, setStatusFilter] = useState("All");

  // Provide a fallback empty array [] so .filter doesn't crash if myOrders is undefined initially
  const { myOrders = [] } = useSelector((state) => state.order);
  const { authUser } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigateTo = useNavigate();

  // FIX 1: Handled authentication redirect inside useEffect instead of breaking the render flow
  useEffect(() => {
    dispatch(fetchMyOrders());
    if (!authUser) {
      navigateTo("/products");
    }
    // dispatch(fetchOrders()); // Uncomment when ready to dispatch
  }, [dispatch, authUser, navigateTo]);

  const filterOrders = myOrders.filter(
    (order) => statusFilter === "All" || order.order_status === statusFilter
  );

  const getStatusIcon = (status) => {
    switch (status) {
      case "Processing":
        return <Package className="w-5 h-5 text-yellow-500" />;
      case "Shipped":
        return <Truck className="w-5 h-5 text-blue-500" />;
      case "Delivered":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "Cancelled":
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Package className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Processing":
        return "bg-yellow-500/20 text-yellow-400";
      case "Shipped":
        return "bg-blue-500/20 text-blue-400";
      case "Delivered":
        return "bg-green-500/20 text-green-400";
      case "Cancelled":
        return "bg-red-500/20 text-red-400";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  const statusArray = ["All", "Processing", "Shipped", "Delivered", "Cancelled"];

  // Early return null if not authenticated while useEffect redirects
  if (!authUser) return null;

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">My Orders</h1>
          <p className="text-muted-foreground">Track and manage your order history.</p>
        </div>

        {/* Status Filter */}
        <div className="glass-card p-4 mb-8">
          <div className="flex items-center space-x-4 flex-wrap">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-primary" />
              <span className="font-medium">Filter by status</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {statusArray.map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all capitalize text-sm ${statusFilter === status
                      ? "gradient-primary text-primary-foreground"
                      : "glass-card hover:glow-on-hover text-foreground"
                    }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Orders List */}
        {filterOrders.length === 0 ? (
          <div className="text-center glass-panel max-w-md mx-auto p-8">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">No orders found</h2>
            <p className="text-muted-foreground">
              {statusFilter === "All"
                ? "You haven't placed any orders yet."
                : `No orders with status "${statusFilter}" found.`}
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {filterOrders.map((order) => (
              <div key={order.id || order._id} className="glass-card p-4 sm:p-6 rounded-xl">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 space-y-4 md:space-y-0">
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1">Order #{order._id || order.id}</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">Placed on {new Date(order.created_at).toLocaleDateString()}</p>
                    <div className="mt-2">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(order.order_status)}
                          <span className={`px-3 py-1 rounded text-xs sm:text-sm font-medium capitalize ${getStatusColor(order.order_status)}`}>{order.order_status}</span>
                        </div>
                        <div className="text-right sm:text-left">
                          <p className="text-xs sm:text-sm text-muted-foreground">Total</p>
                          <p className="text-lg sm:text-xl font-bold text-primary">Rs. {Math.round(order.total_price)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Order Items */}
                <div className="space-y-4">
                  {order?.order_items?.map(item => (
                    <div key={item.product_id} className="flex items-center space-x-4 p-4 bg-secondary/50 rounded-lg">
                      <img src={item.image} alt={item.title}
                        className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-lg" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground truncate text-sm sm:text-base">{item.title}</h4>
                        <p className="text-xs sm:text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground text-sm sm:text-base">Rs. {Math.round(item.price)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;