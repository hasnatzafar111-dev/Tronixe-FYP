import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Header from "./Header";
import { fetchAllOrders, updateOrderStatus, deleteOrder } from "../store/slices/orderSlice";
import { Package, MapPin, Phone, User, Trash2, X, Search, Filter } from "lucide-react";

const Orders = () => {
  const statusArray = ["All", "Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.order);

  const [selectedStatus, setSelectedStatus] = useState({});
  const [filterByStatus, setFilterByStatus] = useState("All");
  const [previewImage, setPreviewImage] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, id: null });
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(fetchAllOrders());
  }, [dispatch]);

  const handleStatusChange = (orderId, newStatus) => {
    setSelectedStatus(prev => ({ ...prev, [orderId]: newStatus }));
    dispatch(updateOrderStatus({ orderId, status: newStatus }));
  };

  const filteredOrders = filterByStatus === "All" 
    ? orders 
    : orders?.filter(order => order.order_status === filterByStatus);

  const searchedOrders = searchTerm 
    ? filteredOrders?.filter(order => 
        order.id?.toString().includes(searchTerm) ||
        order.shipping_info?.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.shipping_info?.email?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : filteredOrders;

  const confirmDelete = () => {
    dispatch(deleteOrder({ orderId: deleteConfirm.id }));
    setDeleteConfirm({ open: false, id: null });
  };

  const getStatusColor = (status) => {
    const colors = {
      "Pending": "bg-yellow-100 text-yellow-700 border-yellow-200",
      "Processing": "bg-blue-100 text-blue-700 border-blue-200",
      "Shipped": "bg-purple-100 text-purple-700 border-purple-200",
      "Delivered": "bg-green-100 text-green-700 border-green-200",
      "Cancelled": "bg-red-100 text-red-700 border-red-200",
      "All": "bg-gray-100 text-gray-700 border-gray-200"
    };
    return colors[status] || colors["All"];
  };

  return (
    <>
      <main className="p-[10px] pl-[10px] md:pl-[17rem] w-full min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="flex-1 md:p-6">
          <Header />
          <div className="mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Orders
            </h1>
            <p className="text-sm text-gray-500 mt-1">Manage and track all orders</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search orders by ID, name, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="text-gray-400 w-5 h-5" />
                <select
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none bg-white"
                  onChange={(e) => setFilterByStatus(e.target.value)}
                  value={filterByStatus}
                >
                  {statusArray.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : searchedOrders?.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No orders found</h3>
                <p className="text-gray-500">Try adjusting your search or filter criteria</p>
              </div>
            ) : (
              <div className="space-y-6">
                {searchedOrders?.map((order) => (
                  <div key={order.id} className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300">
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-lg font-bold text-gray-800">#{order.id}</span>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(order.order_status)}`}>
                            {order.order_status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">
                          Placed on {new Date(order.created_at).toLocaleDateString()} at {new Date(order.created_at).toLocaleTimeString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm text-gray-500">Total Amount</p>
                          <p className="text-2xl font-bold text-gray-900">Rs. {order.total_price}</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                      <div className="bg-blue-50 rounded-xl p-4">
                        <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Customer Information
                        </h4>
                        <div className="space-y-2 text-sm">
                          <p className="flex items-center gap-2">
                            <span className="text-gray-500">Name:</span>
                            <span className="font-medium text-gray-800">{order.shipping_info?.full_name}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <span className="text-gray-500">Email:</span>
                            <span className="font-medium text-gray-800">{order.shipping_info?.email}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-gray-400" />
                            <span className="font-medium text-gray-800">{order.shipping_info?.phone}</span>
                          </p>
                        </div>
                      </div>

                      <div className="bg-purple-50 rounded-xl p-4">
                        <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          Shipping Address
                        </h4>
                        <p className="text-sm text-gray-700">
                          {order.shipping_info?.address}, {order.shipping_info?.city}, {order.shipping_info?.state} - {order.shipping_info?.pincode}
                        </p>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-4 mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3">Ordered Items</h4>
                      {Array.isArray(order.order_items) && order.order_items.length > 0 ? (
                        <div className="space-y-3">
                          {order.order_items.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-4 bg-white rounded-lg p-3 border border-gray-100">
                              {item.image && (
                                <img
                                  src={item.image}
                                  alt={item.title}
                                  className="w-16 h-16 object-cover rounded-lg cursor-pointer hover:scale-105 transition-transform"
                                  onClick={() => setPreviewImage(item.image)}
                                />
                              )}
                              <div className="flex-1">
                                <p className="font-semibold text-gray-800">{item.title}</p>
                                <p className="text-sm text-gray-500">
                                  Qty: {item.quantity} × Rs. {item.price} = <span className="font-medium text-gray-800">Rs. {item.quantity * item.price}</span>
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500">No items in this order</p>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center gap-3">
                        <label className="text-sm font-medium text-gray-700">Update Status:</label>
                        <select
                          value={selectedStatus[order.id] || order.order_status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 outline-none bg-white"
                        >
                          {statusArray.slice(1).map(status => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                      </div>
                      <button
                        onClick={() => setDeleteConfirm({ open: true, id: order.id })}
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete Order
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Image Preview Modal */}
      {previewImage && (
        <div onClick={() => setPreviewImage(null)} className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-[90%] max-h-[90%]">
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <img src={previewImage} alt="Preview" className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl" />
          </div>
        </div>
      )}

      {/* Delete Order Confirm Modal */}
      {deleteConfirm.open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Delete Order?</h3>
              <p className="text-gray-600">This action cannot be undone. Are you sure you want to delete this order?</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={confirmDelete}
                className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-3 px-6 rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setDeleteConfirm({ open: false, id: null })}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-6 rounded-xl font-medium transition-all duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Orders;
