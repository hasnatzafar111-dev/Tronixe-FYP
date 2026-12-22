import { Search, Star, Filter, X } from "lucide-react";
import { categories } from "../data/products";
import ProductCard from "../components/Products/ProductCard";
import Pagination from "../components/Products/Pagination";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { fetchAllProducts } from "../store/slices/productSlice";

const Products =() => {
  const { products, totalProducts } = useSelector((state) => state.product);

  const useQuery = () => {
    return new URLSearchParams(useLocation().search);
  };

  const query = useQuery();
  const searchTerms = query.get("search");
  const searchCategory = query.get("category");

  const [searchQuery, setSearchQuery] = useState(searchTerms || "");
  const [selectedRating, setSelectedRating] = useState(0);
  const [availability, setAvailability] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(searchCategory || "");
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [isMobilefilterOpen, setIsMobilefilterOpen] = useState(false);

  const dispatch = useDispatch();

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedRating(0);
    setAvailability("");
    setSelectedCategory("");
    setPriceRange([0, 10000]);
    setCurrentPage(1);
  };

  const hasActiveFilters = searchQuery || selectedRating || availability || selectedCategory || priceRange[1] !== 10000;

  useEffect(() => {
    dispatch(fetchAllProducts({
      search: searchQuery,
      category: selectedCategory,
      ratings: selectedRating,
      availability,
      price: `${priceRange[0]}-${priceRange[1]}`,
      page: currentPage
    }));
  }, [dispatch, searchQuery, selectedCategory, selectedRating, availability, priceRange, currentPage]);

  const totalPages = Math.ceil(totalProducts / 10);

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setIsMobilefilterOpen(!isMobilefilterOpen)}
            className="lg:hidden mb-4 p-3 glass-card hover:glow-on-hover animate-smooth flex items-center justify-center space-x-2"
            aria-label="Toggle filters"
          >
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>
          {/* SideBar Filter */}
          <div className={`lg:block ${isMobilefilterOpen ? 'block' : 'hidden'} w-full lg:w-72 xl:w-80 space-y-6`}>
            <div className="glass-panel p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-foreground">Filters</h2>
                <div className="flex items-center gap-2">
                  {hasActiveFilters && (
                    <button
                      onClick={clearFilters}
                      className="p-2 glass-card hover:glow-on-hover animate-smooth flex items-center gap-1 text-sm text-primary"
                      aria-label="Clear all filters"
                    >
                      <X className="w-4 h-4" />
                      <span className="hidden sm:inline">Clear</span>
                    </button>
                  )}
                  <button
                    onClick={() => setIsMobilefilterOpen(false)}
                    className="lg:hidden p-2 glass-card hover:glow-on-hover"
                    aria-label="Close filters"
                  >
                    <Filter className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {/* Price Range */}
              <div className="mb-6">
                <h3 className="text-base sm:text-lg font-medium text-foreground mb-3">Price Range</h3>
                <div className="space-y-2">
                  <input
                    type='range'
                    min="0"
                    max="1000000"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], parseInt(e.target.value)])
                    }
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Rs. {priceRange[0]}</span>
                    <span>Rs. {priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="mb-6">
                <h3 className="text-base sm:text-lg font-medium text-foreground mb-3">Rating</h3>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setSelectedRating(selectedRating === rating ? 0 : rating)}
                      className={`flex items-center space-x-2 w-full p-2 rounded transition-all ${selectedRating === rating ? 'bg-primary/20' : "hover:bg-secondary"}`}
                    >
                      {[...Array(rating)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                        />
                      ))}
                      <span className="text-sm text-muted-foreground">& up</span>
                    </button>
                  ))}
                </div>
              </div>
              {/* Availability */}
              <div className="mb-6">
                <h3 className="text-base sm:text-lg font-medium text-foreground mb-3">
                  Availability
                </h3>
                <div className="space-y-2">
                  {["in-stock", "limited", "out-of-stock"].map((status) => (
                    <button
                      key={status}
                      onClick={() => setAvailability(availability === status ? "" : status)}
                      className={`w-full p-2 text-left rounded transition-all ${availability === status ? 'bg-primary/20' : 'hover:bg-secondary'}`}
                    >
                      {status === "in-stock" && "In Stock"}
                      {status === "limited" && "Limited Stock"}
                      {status === "out-of-stock" && "Out of Stock"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category */}
              <div className="mb-6">
                <h3 className="text-base sm:text-lg font-medium text-foreground mb-3">Category</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory("")}
                    className={`w-full p-2 text-left rounded transition-all ${selectedCategory === "" ? "bg-primary/20" : "hover:bg-secondary"}`}
                  >
                    All Categories
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.name)}
                      className={`w-full p-2 text-left rounded transition-all ${selectedCategory === category.name ? "bg-primary/20" : "hover:bg-secondary"}`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Main Content */}
          <div className="flex-1">
            {/* Search Bar */}
            <div className="mb-6 sm:mb-8">
              <div className="relative w-full">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground"
                />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder-muted-foreground transition-all"
                />
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-4">
              {products && products.length > 0 ? (
                products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <p className="text-muted-foreground text-lg">
                    No products found matching your criteria
                  </p>
                </div>
              )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6 sm:mt-8">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

};

export default Products;