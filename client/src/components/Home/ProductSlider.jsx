import { useRef } from "react";
import { ChevronLeft, ChevronRight, Star, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { addToCart } from "../../store/slices/cartSlice";
import { toggleCart } from "../../store/slices/popupSlice";
import { useDispatch } from "react-redux";

const ProductSlider = ({ title, products }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  const dispatch = useDispatch();
  const handleAddToCart = (product, quantity, e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ product, quantity }));
    dispatch(toggleCart());
  };
  return (
    <>
      <section className="py-12 sm:py-16 px-4">
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">{title}</h2>
          <div className="flex space-x-2">
            <button
              onClick={() => scroll("left")}
              className="p-2 glass-card hover:glow-on-hover animate-smooth"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-2 glass-card hover:glow-on-hover animate-smooth"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex space-x-4 sm:space-x-6 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4">
          {products.map((product) => (
            <div key={product.id} className="flex flex-col shrink-0 w-64 sm:w-80 glass-card hover:glow-on-hover animate-smooth group relative">
              {/* Products Image */}
              <Link to={`/product/${product.id}`} className="relative overflow-hidden rounded-lg mb-4 block">
                <img
                  src={product.images && product.images.length > 0 ? product.images[0].url : ''}
                  alt={product.name}
                  className="w-full h-40 sm:h-48 object-contain group-hover:scale-110 transition-transform duration-300"
                />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col space-y-2">
                  {new Date() - new Date(product.created_at) < 30 * 24 * 60 * 60 * 1000 && (
                    <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded">New</span>
                  )}
                  {product.ratings >= 4.5 && (
                    <span className="px-2 py-1 bg-gradient-to-r from-yellow-400 to-rose-500 text-white text-xs font-semibold rounded">TOP RATED</span>
                  )}
                </div>

                {/* Quick ADD to Cart */}
                <button
                  onClick={(e) => handleAddToCart(product, product.quantity || 1, e)}
                  className="absolute bottom-3 right-3 p-2 glass-card hover:glow-on-hover animate-smooth opacity-0 group-hover:opacity-100 transition-opacity"
                  disabled={product.stock === 0}
                  aria-label="Add to cart"
                >
                  <ShoppingCart className="w-5 h-5 text-primary" />
                </button>
              </Link>

              {/* Product Info */}
              <div className="px-4 pb-4">
                <Link to={`/product/${product.id}`}>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                </Link>

                {/* Product Rating */}
                <div className="flex items-center space-x-2 mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3 h-3 sm:w-4 sm:h-4 ${i < Math.floor(product.ratings || 0) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                    ))}
                  </div>
                  <span className="text-xs sm:text-sm text-muted-foreground">{product.review_count || 0} reviews</span>
                </div>

                {/* Product Price */}
                <div className="flex items-center space-x-2">
                  <span className="text-base sm:text-lg font-bold text-primary">Rs. {product.price}</span>
                </div>

                {/* Product Availability */}
                <div>
                  <span className={`text-xs px-2 py-1 rounded ${product.stock > 5 ? 'bg-green-500/20 text-green-400' : product.stock > 0 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>
                    {product.stock > 5 ? 'In Stock' : product.stock > 0 ? 'Limited Stock' : 'Out of Stock'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default ProductSlider;
