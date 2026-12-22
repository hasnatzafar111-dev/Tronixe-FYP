import { createSlice } from "@reduxjs/toolkit";
import { axiosInstance } from "../../lib/axios";
import { toast } from "react-toastify";

const productSlice = createSlice({
  name: "product",
  initialState: {
    loading: false,
    products: [],
    totalProducts: 0,
    fetchingProducts: false,
  },
  reducers: {
    createProductRequest(state){
      state.loading = true;
    },
    createProductSuccess(state, action) {
      state.loading = false;
      state.products = [action.payload, ...state.products];
    },
    createProductFailed(state){
      state.loading = false;
    },
    getAllProductsRequest(state){
      state.loading = true;
    },
    getAllProductsSuccess(state, action) {
      state.loading = false;
      state.products = action.payload.products;
      state.totalProducts = action.payload.totalProducts;
    },
    getAllProductsFailed(state){
      state.loading = false;
    },
    updateProductsRequest(state){
      state.loading = true;
    },
    updateProductsSuccess(state, action) {
      state.loading = false;
      state.products = state.products.map((product) => product.id === action.payload.id ? action.payload : product);
    },
    updateProductsFailed(state){
      state.loading = false;
    },
    deleteProductsRequest(state){
      state.loading = true;
    },
    deleteProductsSuccess(state, action) {
      state.loading = false;
      state.products = state.products.filter((product) => product.id !== action.payload.id);
      state.totalProducts = Math.max(0, state.totalProducts - 1);
    },
    deleteProductsFailed(state){
      state.loading = false;
    },

  },
});


export const createNewProduct = (data) => async (dispatch) => {
  dispatch(productSlice.actions.createProductRequest());
  await axiosInstance.post("/product/admin/create", data).then((res) => {
    dispatch(productSlice.actions.createProductSuccess(res.data.product || res.data));
    toast.success(res.data.message || "Product created successfully");
  })
  .catch((error) => {
    dispatch(productSlice.actions.createProductFailed());
    toast.error(error.response?.data?.message || "Failed to create product");
  });
};

export const fetchAllProducts = (page) => async (dispatch) => {
  dispatch(productSlice.actions.getAllProductsRequest());
  await axiosInstance
   .get(`/product?page=${page || 1}`)
   .then((res) => {
     dispatch(productSlice.actions.getAllProductsSuccess(res.data));
   })
   .catch((error) => {
     dispatch(productSlice.actions.getAllProductsFailed());
   });
};


export const updateProduct = (data, id) => async (dispatch) => {
  dispatch(productSlice.actions.updateProductsRequest());
  await axiosInstance.put(`/product/admin/update/${id}`, data).then((res) => {
    dispatch(productSlice.actions.updateProductsSuccess(res.data.updatedProduct || res.data.product || res.data));
    toast.success(res.data.message || "Product updated successfully");
  })
  .catch((error) => {
    dispatch(productSlice.actions.updateProductsFailed());
    toast.error(error.response?.data?.message || "Failed to update product");
  });
};

export const deleteProduct = (id, page) => async (dispatch, getState) => {
  dispatch(productSlice.actions.deleteProductsRequest());
  await axiosInstance.delete(`/product/admin/delete/${id}`).then(res=>{
    dispatch(productSlice.actions.deleteProductsSuccess({ id }));
    toast.success(res.data.message || "Product deleted successfully");
    const state = getState();
    const updatedTotal = state.product.totalProducts;
    const updatedMaxPage = Math.ceil(updatedTotal / 10) || 1;
    const validPage = Math.min(page, updatedMaxPage);
    dispatch(fetchAllProducts(validPage));
  })
  .catch((error) => {
    dispatch(productSlice.actions.deleteProductsFailed());
    toast.error(error.response?.data?.message || "Failed to delete product");
  })
}
export default productSlice.reducer;

