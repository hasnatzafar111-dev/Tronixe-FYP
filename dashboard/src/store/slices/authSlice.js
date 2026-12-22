import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { axiosInstance } from "../../lib/axios";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    loading: false,
    user: null,
    isAuthenticated: false,
  },
  reducers: {
    loginRequest(state) {
      state.loading = true;
    },
    loginSuccess(state, action) {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    loginFailure(state) {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
    },
    getUserRequest(state) {
      state.loading = true;
    },
    getUserSuccess(state, action) {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    getUserFailed(state) {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
    },
    logoutRequest(state) {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
    },
    logoutSuccess(state, action) {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
    },
    logoutFailed(state) {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
    },
    ForgotPasswordRequest(state) {
      state.loading = true;
    },
    ForgotPasswordSuccess(state, action) {
      state.loading = false;
    },
    ForgotPasswordFailed(state) {
      state.loading = false;
    },
    ResetPasswordRequest(state) {
      state.loading = true;
    },
    ResetPasswordSuccess(state, action) {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload;
    },
    ResetPasswordFailed(state) {
      state.loading = false;
    },
    updateProfileRequest(state) {
      state.loading = true;
    },
    updateProfileSuccess(state, action) {
      state.loading = false;
      state.user = action.payload;
    },
    updateProfileFailed(state) {
      state.loading = false;
    },
    updatePasswordRequest(state) {
      state.loading = true;
    },
    updatePasswordSuccess(state) {
      state.loading = false;
    },
    updatePasswordFailed(state) {
      state.loading = false;
    },
    resetAuthSlice(state) {
      state.loading = false;
      state.user = state.user;
      state.isAuthenticated = state.isAuthenticated;
    },
  },
});

export const login = (data) => async (dispatch) => {
  dispatch(authSlice.actions.loginRequest());
  try {
    await axiosInstance.post("/auth/login", data).then((res) => {
      if (res.data.user.role === "Admin") {
        dispatch(authSlice.actions.loginSuccess(res.data.user));
        toast.success(res.data.message);
      } else {
        dispatch(authSlice.actions.loginFailure());
        toast.error(res.data.message);
      }
    });
  } catch (error) {
    dispatch(authSlice.actions.loginFailure());
    toast.error(error.response?.data?.message || "Login failed");
  }
};

export const getUser = () => async (dispatch) => {
  dispatch(authSlice.actions.getUserRequest());
  try {
    await axiosInstance.get("/auth/me").then((res) => {
      dispatch(authSlice.actions.getUserSuccess(res.data.user));
    });
  } catch (error) {
    dispatch(authSlice.actions.getUserFailed());
  }
};
export const logout = () => async (dispatch) => {
  try {
    await axiosInstance.get("/auth/logout").then((res) => {
      dispatch(authSlice.actions.logoutSuccess());
      toast.success(res.data.message);
      dispatch(authSlice.actions.resetAuthSlice());
    });
  } catch (error) {
    dispatch(authSlice.actions.getUserFailed());
    toast.error(error.response.data.message || "Logout failed");
    dispatch(authSlice.actions.resetAuthSlice());
  }
};
export const ForgotPassword = (email) => async (dispatch) => {
  dispatch(authSlice.actions.ForgotPasswordRequest());
  try {
    await axiosInstance.post("/auth/password/forgot?frontendUrl=http://localhost:5174", email)
    .then((res) => {
      dispatch(authSlice.actions.ForgotPasswordSuccess());
      toast.success(res.data.message);
    });
  } catch (error) {
    dispatch(authSlice.actions.ForgotPasswordFailed());
    toast.error(
      error.response?.data?.message || "Cannot request for reset password"
    );
  }
};
export const resetPassword = (newData,token) => async (dispatch) => {
  dispatch(authSlice.actions.ResetPasswordRequest());
  try {
    await axiosInstance.put(`/auth/password/reset/${token}`, newData)
    .then((res) => {
      dispatch(authSlice.actions.ResetPasswordSuccess(res.data.user));
      toast.success(res.data.message);
    
    });
  } catch (error) {
    dispatch(authSlice.actions.ResetPasswordFailed());
    toast.error(error.response?.data?.message || "Failed to reset password.");
  }

};
export const updateAdminProfile = (data) => async (dispatch) => {
  dispatch(authSlice.actions.updateProfileRequest());
  try {
    await axiosInstance.put(`/auth/profile/update`, data)
    .then((res) => {
      dispatch(authSlice.actions.updateProfileSuccess(res.data.user));
      toast.success(res.data.message);
    
    });
  } catch (error) {
    dispatch(authSlice.actions.updateProfileFailed());
    toast.error(error.response?.data?.message || "Failed to update profile.");
  }

};
export const updateAdminPassword = (data) => async (dispatch) => {
  dispatch(authSlice.actions.updatePasswordRequest());
  try {
    await axiosInstance.put(`/auth/password/update`, data)
    .then((res) => {
      dispatch(authSlice.actions.updatePasswordSuccess());
      toast.success(res.data.message);
    
    });
  } catch (error) {
    dispatch(authSlice.actions.updatePasswordFailed());
    toast.error(error.response?.data?.message || "Failed to update password.");
  }

};
export const resetAuthSlice = () => (dispatch) => {
  dispatch(authSlice.actions.resetAuthSlice());
};
export default authSlice.reducer;
