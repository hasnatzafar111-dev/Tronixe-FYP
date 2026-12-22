import React, { useEffect } from "react";
import HeroSlider from "../components/Home/HeroSlider";
import CategoryGrid from "../components/Home/CategoryGrid";
import ProductSlider from "../components/Home/ProductSlider";
import FeatureSection from "../components/Home/FeatureSection";
import NewsletterSection from "../components/Home/NewsletterSection";
import { useSelector, useDispatch } from "react-redux";
import { fetchAllProducts } from "../store/slices/productSlice";
import CourierPartners from "../components/Home/CourierPartners";

const Index = () => {
  const dispatch = useDispatch();
  const { topRatedProducts, newProducts } = useSelector(
    (state) => state.product
  );

  useEffect(() => {
    dispatch(fetchAllProducts({}));
  }, [dispatch]);
  return (
    <div className="min-h-screen">
      <HeroSlider />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <CategoryGrid />
        {newProducts && newProducts.length > 0 && (
          <ProductSlider title="New Arrivals" products={newProducts} />
        )}
        {topRatedProducts && topRatedProducts.length > 0 && (
          <ProductSlider
            title="Top Rated Products"
            products={topRatedProducts}
          />
        )}
        <FeatureSection />
        <CourierPartners />
        <NewsletterSection />
      </div>
    </div>
  );
};

export default Index;
