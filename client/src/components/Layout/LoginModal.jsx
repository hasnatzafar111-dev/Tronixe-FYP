import { useState, useEffect } from "react";
import { X, Mail, Lock, User, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { forgotPassword, register, resetPassword, login } from "../../store/slices/authSlice";
import { toggleAuthPopup } from "../../store/slices/popupSlice";

const LoginModal = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const {
    authUser,
    isSigningUp,
    isLogingIn,
    isRequestingforToken
  } = useSelector((state) => state.auth);
  const { isAuthPopupOpen } = useSelector((state) => state.popup);
  const [mode, setMode] = useState("signin"); //signin | signup | reset | forgot
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  // Detect reset password URL and open popup with reset mode
  useEffect(() => {
    if (location.pathname.startsWith('/password/reset/')) {
      setMode("reset");
      dispatch(toggleAuthPopup());
    }
  }, [location.pathname, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('email', formData.email);
    data.append('password', formData.password);
    if (mode === 'signup') {
      data.append('name', formData.name);
    }
    if (mode === 'forgot') {
      dispatch(forgotPassword({ email: formData.email })).then(() => {
        dispatch(toggleAuthPopup());
        setMode('signin');
      });
      return;
    }
    if (mode === 'reset') {
      const token = location.pathname.split('/').pop();
      dispatch(resetPassword({ token, password: formData.password, confirmPassword: formData.confirmPassword }));
      return;
    }
    if (mode === "signup") {
      dispatch(register(data));
    } else {
      dispatch(login(data));
    }

    if (authUser) {
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
      });
    }
  };

  if (!isAuthPopupOpen || authUser) return null;
  let isloading = isSigningUp || isLogingIn || isRequestingforToken;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Overlay */}
        <div
          className="absolute inset-0 backdrop-blur-md bg-[hsla(var(--glass-bg))]"
          onClick={() => dispatch(toggleAuthPopup())}
        />
        {/* Modal */}
        <div className="relative z-10 glass-panel w-full max-w-md animate-fade-in-up">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              {mode !== "signin" && (
                <button
                  onClick={() => setMode("signin")}
                  className="p-2 rounded-lg glass-card hover:glow-on-hover animate-smooth"
                  aria-label="Go back"
                >
                  <ArrowLeft className="w-5 h-5 text-primary" />
                </button>
              )}
              <h2 className="text-2xl font-bold text-primary">
                {mode === "reset"
                  ? "Reset Password"
                  : mode === "signup"
                    ? "Create Account"
                    : mode === "forgot"
                      ? "Forgot Password"
                      : "Welcome Back"}
              </h2>
            </div>
            <button
              onClick={() => dispatch(toggleAuthPopup())}
              className="p-2 rounded-lg glass-card hover:glow-on-hover animate-smooth"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-primary" />
            </button>
          </div>

        {/* Authentication Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name - Only for SignUp */}
          {mode === "signup" && (
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none" required
              />
            </div>
          )}

          {/* Email Always Visible except reset mode */}
          {mode !== "reset" && (
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none" required
              />
            </div>
          )}

          {/* Password - always visible except forgot mode*/}
          {mode !== "forgot" && (
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-10 pr-12 py-3 bg-secondary border border-border rounded-lg focus:outline-none" required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-primary"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          )}

          {/* Confirm Password - Only Visible for Reset Mode */}
          {mode === "reset" && (
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full pl-10 pr-12 py-3 bg-secondary border border-border rounded-lg focus:outline-none" required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-primary"
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          )}

          {/* Forgot Password Toggle Button/Link */}
          {
            mode === "signin" && (
              <div className="text-right text-sm">
                <button type="button" onClick={() => setMode("forgot")} className="text-primary hover:text-accent animate-smooth">Forgot Password</button>
              </div>
            )
          }

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isloading}
            className={`w-full py-3 gradient-primary flex justify-center items-center gap-2 text-primary-foreground rounded-lg font-semibold animate-smooth ${isloading ? "opacity-70 cursor-not-allowed" : "hover:glow-on-hover"
              }`}
          >
            {isloading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>{mode === "reset"
                  ? "Resetting Password..."
                  : mode === "signup"
                    ? "Signing Up..."
                    : mode === "forgot"
                      ? "Requesting for email..."
                      : "Signing In..."
                }{" "}</span>

              </>
            ) : mode === "reset" ? ("Reset Password") : mode === "signup" ? ("Create Account") : mode === "forgot" ? ("Send reset email") : ("Sign In")}
          </button>

        </form>
        {/* Mode Toggle */}
        {["signin", "signup"].includes(mode) && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => {
                setMode((prev) => (prev === "signin" ? "signup" : "signin"));
              }}
              className="text-primary hover:text-accent animate-smooth"
            >
              {mode === "signup" ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
            </button>


          </div>
        )}

      </div>
    </div>
    </>
  );
};

export default LoginModal;
