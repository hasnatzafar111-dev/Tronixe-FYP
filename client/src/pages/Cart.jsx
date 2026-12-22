import { Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, updateCartQuantity } from "../store/slices/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.cart);
  const auth = useSelector((state) => state.auth);
  const updateQuantity = (id, quantity) => {
    if(quantity <= 0) {
      dispatch(removeFromCart(id));

    }else{
      dispatch(updateCartQuantity({id, quantity}));
    }
  };
  let total = 0;
  if(cart) {
    total = cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity, 0
    );
  }
  let cartItemsCount = 0;
  if(cart) {
    cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
  }
  if (!cart || cart.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center glass-panel p-8 max-w-md mx-4">
          <h1 className="text-3xl font-bold text-foreground mb-8">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-8">Looks like you have not added any items to your cart yet.</p>
          <Link
            to={"/products"}
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg text-primary-foreground gradient-primary hover:glow-on-hover animate-smooth font-semibold"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen pt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">Shopping Cart</h1>
            <p className="text-muted-foreground">
              {cartItemsCount} item{cartItemsCount !== 1 ? "s" : ""} in your cart
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => {
                return (
                  <div key={item.product.id} className="glass-card p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
                      <Link to={`/products/${item.product.id}`} className="flex-shrink-0">
                        <img
                          src={item.product.images[0]?.url}
                          alt={item.product.name}
                          className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg hover:scale-105 transition-transform"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link to={`/products/${item.product.id}`} className="block hover:text-primary transition-colors">
                          <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1 line-clamp-2">{item.product.name}</h3>
                        </Link>
                        <p className="text-muted-foreground text-sm mb-2">
                          Category: {item.product.category}
                        </p>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg sm:text-xl font-bold text-primary">Rs. {item.product.price}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <button
                            disabled={item.quantity === 1}
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-2 glass-card hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-12 text-center font-semibold text-lg">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-2 glass-card hover:glow-on-hover animate-smooth"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <button
                          onClick={() => dispatch(removeFromCart(item.product.id))}
                          className="p-2 glass-card hover:glow-on-hover animate-smooth text-destructive"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-foreground">
                          Rs. {Math.round(item.product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="lg:col-span-1">
              <div className="glass-panel sticky top-24 p-6">
                <h2 className="text-xl font-bold text-foreground mb-6">Order Summary</h2>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal ({cartItemsCount} items)</span>
                    <span className="font-semibold">Rs. {Math.round(total)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-semibold text-green-500">{total > 50 ? 'Free' : 'Rs. 2'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax</span>
                    <span className="font-semibold">Rs. {Math.round(total * 0.08)}</span>
                  </div>
                  <div className="border-t border-[hsla(var(--glass-border))] pt-4">
                    <div className="flex justify-between">
                      <span className="text-lg font-semibold">Total</span>
                      <span className="text-lg font-bold text-primary">Rs. {Math.round(total + (total * 0.08))}</span>
                    </div>
                  </div>
                </div>

                {auth.authUser ? (
                  <Link
                    to={"/payment"}
                    className="w-full block text-center py-4 gradient-primary text-primary-foreground rounded-lg hover:glow-on-hover animate-smooth font-semibold mb-4"
                  >
                    Proceed to Checkout
                  </Link>
                ) : (
                  <div className="text-center mb-4">
                    <p className="text-sm text-muted-foreground mb-2">Please log in to checkout</p>
                  </div>
                )}
                <Link
                  to={"/products"}
                  className="w-full block text-center py-4 bg-secondary text-foreground rounded-lg animate-smooth font-semibold border border-border hover:bg-accent transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
