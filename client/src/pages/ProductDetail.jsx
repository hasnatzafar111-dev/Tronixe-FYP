import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Plus,
  Minus,
  Loader,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductsDetails } from "../store/slices/productSlice";
import { addToCart } from "../store/slices/cartSlice";
import ReviewsContainer from "../components/Products/ReviewsContainer";
import ProductSlider from "../components/Home/ProductSlider";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigateTo = useNavigate();
  const product = useSelector((state) => state.product?.productDetails);
  const {loading, productReviews, products} = useSelector((state) => state.product);
  const [ selectedImage, setSelectedImage] = useState(0);
  const [ quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  // Get related products by category (excluding current product)
  const relatedProducts = products?.filter(
    (p) => p.category === product?.category && p.id !== product?.id
  ).slice(0, 8) || [];

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity}));
  };

  const handleBuyNow = () => {
    dispatch(addToCart({ product, quantity }));
    navigateTo("/payment");
  };

  useEffect(() => {
    dispatch(fetchProductsDetails(id));
  }, [dispatch, id]);
  if (!product) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center glass-panel p-8 max-w-md">
          <h1 className="text-xl font-bold text-foreground mb-4">
            Product Not Found
          </h1>
          <p className="text-muted-foreground mb-6">
            The product you're looking for does not exist.
          </p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }
  
  return (
    <>
      <div className="min-h-screen pt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
            {/* Product Images */}
            <div>
              <div className="glass-card p-4 mb-4">
                {product.images && product.images.length > 0 ? (
                  <img
                    src={product.images[selectedImage]?.url}
                    alt={product.name}
                    className="w-full h-64 sm:h-80 lg:h-96 object-contain rounded-lg"
                  />
                ) : (
                  <div className="glass-card min-h-[300px] sm:min-h-[320px] lg:min-h-[418px] p-4 mb-4 animate-pulse" />
                )}
                <div className="flex space-x-2 mt-4 overflow-x-auto scrollbar-hide">
                  {product.images &&
                    product?.images.map((image, index) => {
                      return (
                        <button
                          key={index}
                          onClick={() => setSelectedImage(index)}
                          className={`w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === index ? "border-primary" : "border-transparent hover:border-primary/50"}`}
                          aria-label={`View image ${index + 1}`}
                        >
                          <img
                            src={image?.url}
                            alt={`${product.name} - ${index + 1}`}
                            className="w-full h-full object-contain"
                          />
                        </button>
                      );
                    })}
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.created_at && new Date(product.created_at) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) && (
                    <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded">New</span>
                  )}
                  {product?.ratings >= 4.5 && (
                    <span className="px-2 py-1 bg-gradient-to-r from-yellow-400 to-rose-500 text-white text-xs font-semibold rounded">Top Rated</span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">{product.name}</h1>
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(product.ratings || 0) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-foreground font-medium">
                    {product.ratings || 0}
                  </span>
                  <span className="text-muted-foreground">
                    ({productReviews?.length || 0} reviews)
                  </span>
                </div>
                <div className="flex items-center space-x-4 mb-6">
                  <span className="text-2xl sm:text-3xl font-bold text-primary">Rs. {product.price}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-6">
                  <span className="text-muted-foreground text-sm">Category: {product.category}</span>
                  <span className={`px-3 py-1 rounded text-xs sm:text-sm ${product.stock > 5 ? 'bg-green-500/20 text-green-400' : product.stock > 0 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>
                    {product.stock > 5 ? 'In Stock' : product.stock > 0 ? 'Limited Stock' : 'Out of Stock'}
                  </span>
                </div>
                <div className="glass-card p-6 mb-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <span className="text-base sm:text-lg font-medium">Quantity:</span>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-2 glass-card hover:glow-on-hover animate-smooth"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 text-center font-semibold text-lg">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-2 glass-card hover:glow-on-hover animate-smooth"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={handleAddToCart}
                      disabled={product.stock === 0}
                      className="flex items-center justify-center space-x-2 py-3 gradient-primary text-primary-foreground rounded-lg hover:glow-on-hover animate-smooth font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      <span>Add to Cart</span>
                    </button>
                    <button
                      onClick={handleBuyNow}
                      disabled={product.stock === 0}
                      className="flex items-center justify-center space-x-2 py-3 gradient-primary text-primary-foreground rounded-lg hover:glow-on-hover animate-smooth font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      <span>Buy Now</span>
                    </button>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>

          {/* Tabs Section */}
          <div className="glass-card w-full">
            <div className="flex border-b border-[hsla(var(--glass-border))]">
              {["description", "reviews"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 sm:px-6 py-4 font-medium capitalize transition-all ${activeTab === tab ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="p-6">
              {activeTab === "description" && (
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    Product Description
                  </h3>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{product.description}</p>
                </div>
              )}
              {activeTab === "reviews" && (
                <>
                  <ReviewsContainer product={product} productReviews={productReviews || []} />
                </>
              )}
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <ProductSlider title="Related Products" products={relatedProducts} />
          </div>
        )}
      </div>
    </>
  );
};

export default ProductDetail;
