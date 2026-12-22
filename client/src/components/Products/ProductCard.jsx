import React from "react";
import { Star, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/slices/cartSlice";
import { toggleCart } from "../../store/slices/popupSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (product, quantity, e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ product, quantity }));
    dispatch(toggleCart());
  };

  // 30 days * 24 hours * 60 minutes * 60 seconds * 1000 milliseconds
  const isNewProduct = new Date() - new Date(product.created_at) < 30 * 24 * 60 * 60 * 1000;

  return (
    <div className="glass-card hover:glow-on-hover animate-smooth group relative flex flex-col justify-between h-full">
      {/* Link wrapping the image area */}
      <Link to={`/product/${product.id}`} className="block">
        {/* Product Images */}
        <div className="relative overflow-hidden rounded-lg mb-4">
          <img
            src={product.images?.[0]?.url || "/placeholder.jpg"}
            alt={product.name}
            className="w-full h-40 sm:h-48 object-contain group-hover:scale-110 transition-transform duration-300"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col space-y-2 z-10">
            {isNewProduct && (
              <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded">
                New
              </span>
            )}
            {product.ratings >= 4.5 && (
              <span className="px-2 py-1 bg-gradient-to-r from-yellow-400 to-rose-500 text-white text-xs font-semibold rounded">
                TOP RATED
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Quick ADD to Cart (Kept safe outside the Link) */}
      <button
        onClick={(e) => handleAddToCart(product, product.quantity || 1, e)}
        className="absolute bottom-28 sm:bottom-32 right-3 p-2 glass-card hover:glow-on-hover animate-smooth opacity-0 group-hover:opacity-100 transition-opacity z-20"
        disabled={product.stock === 0}
        aria-label="Add to cart"
      >
        <ShoppingCart className="w-5 h-5 text-primary" />
      </button>

      {/* Product Info */}
      <div className="px-4 pb-4 flex flex-col flex-grow justify-between">
        <div>
          <Link to={`/product/${product.id}`}>
            <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>

          {/* Product Rating */}
          <div className="flex items-center space-x-2 mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 sm:w-4 sm:h-4 ${
                    i < Math.floor(product.ratings || 0)
                      ? "text-yellow-400 fill-current"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs sm:text-sm text-muted-foreground">
              {product.review_count || 0} reviews
            </span>
          </div>
        </div>

        {/* Price and Availability Footer */}
        <div className="space-y-2 mt-auto">
          <div className="flex items-center space-x-2">
            <span className="text-base sm:text-lg font-bold text-primary">Rs. {product.price}</span>
          </div>

          <div>
            <span
              className={`text-xs px-2 py-1 rounded ${
                product.stock > 5
                  ? "bg-green-500/20 text-green-400"
                  : product.stock > 0
                  ? "bg-yellow-500/20 text-yellow-400"
                  : "bg-red-500/20 text-red-400"
              }`}
            >
              {product.stock > 5 ? "In Stock" : product.stock > 0 ? "Limited Stock" : "Out of Stock"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;