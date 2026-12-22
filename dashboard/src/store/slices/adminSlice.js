import { createSlice } from "@reduxjs/toolkit";
import { axiosInstance } from "../../lib/axios";
import { toast } from "react-toastify";

export const adminSlice = createSlice({
  name: "admin",
  initialState: {
    loading: false,
    totalUsers: 0,
    users: [],
    totalRevenueAllTime: 0,
    todayRevenue: 0,
    yesterdayRevenue: 0,
    totalUsersCount: 0,
    monthlySales: [],
    orderStatusCounts: {},
    topSellingProducts: [],
    lowStockProducts: 0,
    revenueGrowth: "",
    newUsersThisMonth: 0,
    currentMonthSales: 0,
  },
  reducers: {
    getAllUsersRequest(state) {
      state.loading = true;
    },
    getAllUsersSuccess(state, action) {
      state.loading = false;
      state.users = action.payload.users;
      state.totalUsers = action.payload.totalUsers;
    },
    getAllUsersFailure(state) {
      state.loading = false;
    },
    deleteUserRequest(state) {
      state.loading = true;
    },
    deleteUserSuccess(state, action) {
      state.loading = false;
      state.users = state.users.filter((user) => user.id !== action.payload);
      state.totalUsers = Math.max(0, state.totalUsers - 1);
      state.totalUsersCount = Math.max(0, state.totalUsersCount - 1);
    },
    deleteUserFailure(state) {
      state.loading = false;
    },
    getStateRequest(state) {
      state.loading = true;
    },
    getStateSuccess(state, action) {
      state.loading = false;
      state.totalRevenueAllTime = action.payload.totalRevenueAllTime;
      state.todayRevenue = action.payload.todayRevenue;
      state.yesterdayRevenue = action.payload.yesterdayRevenue;
      state.totalUsersCount = action.payload.totalUsersCount;
      state.monthlySales = action.payload.monthlySales;
      state.orderStatusCounts = action.payload.orderStatusCounts;
      state.topSellingProducts = action.payload.topSellingProducts;
      state.lowStockProducts = action.payload.lowStockProducts?.length;
      state.revenueGrowth = action.payload.revenueGrowth;
      state.newUsersThisMonth = action.payload.newUsersThisMonth;
      state.currentMonthSales = action.payload.currentMonthSales;
    },
    getStateFailure(state) {
      state.loading = false;
    },
  },
});

export const fetchAllUSers = (page) => async (dispatch) => { 
  dispatch(adminSlice.actions.getAllUsersRequest());
  await axiosInstance.get(`/admin/getAllUsers?page=${page || 1}`)
    .then((response) => {
      dispatch(adminSlice.actions.getAllUsersSuccess(response.data));
    })
    .catch((error) => {
      dispatch(adminSlice.actions.getAllUsersFailure());
    });
}

export const deleteUsers = (id, page) => async (dispatch, getState) => {
  dispatch(adminSlice.actions.deleteUserRequest());
  await axiosInstance.delete(`/admin/delete/${id}`)
    .then((response) => {
      dispatch(adminSlice.actions.deleteUserSuccess(id));
      toast.success(response.data.message || 'User deleted successfully');
      const state = getState();
      const updatedTotal = state.admin.totalUsers;
      const updatedMaxPage = Math.ceil(updatedTotal / 10) || 1;
      const validPage = Math.min(page, updatedMaxPage);
      dispatch(fetchAllUSers(validPage));
    })
    .catch((error) => {
      dispatch(adminSlice.actions.deleteUserFailure());
      toast.error(error.response?.data?.message || 'Failed to delete user');
    });
};

export const getDashboardStats = () => async (dispatch) => { 
  dispatch(adminSlice.actions.getStateRequest());
  await axiosInstance.get(`/admin/fetch/dashboard-stats`)
    .then((response) => {
      dispatch(adminSlice.actions.getStateSuccess(response.data));
    })
    .catch((error) => {
      dispatch(adminSlice.actions.getStateFailure());
    });
}

export default adminSlice.reducer;
