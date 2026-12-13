import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
  Eye,
  EyeOff,
  Ticket,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await login(formData);

      // Check actual login response
      const loggedInUser = response.user;

      console.log("Login successful");
      console.log("User role:", loggedInUser?.role);

      if (loggedInUser?.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/events", { replace: true });
      }

    } catch (err) {
      console.error("Login Error:", err);

      setError(
        err.response?.data?.message ||
        "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    height: "54px",
    padding: "0 48px",
    borderRadius: "12px",
    backgroundColor: "#0b1324",
    border: "1px solid #334155",
    color: "#ffffff",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
  };

  const labelStyle = {
    display: "block",
    color: "#d1d5db",
    fontSize: "14px",
    fontWeight: "600",
    marginBottom: "10px",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "30px 16px",
        boxSizing: "border-box",
        background: "#080d1b",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "460px",
          padding: "40px",
          boxSizing: "border-box",
          borderRadius: "24px",
          background: "#111a2e",
          border: "1px solid #273449",
          boxShadow: "0 25px 60px rgba(0,0,0,0.4)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "25px" }}>
          <div
            style={{
              width: "68px",
              height: "68px",
              borderRadius: "20px",
              background: "#172e59",
              border: "1px solid #244b85",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 18px",
            }}
          >
            <Ticket size={32} color="#60a5fa" />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "8px",
              color: "#60a5fa",
              fontSize: "14px",
              fontWeight: "700",
              marginBottom: "12px",
            }}
          >
            <Sparkles size={17} />
            EVENT TICKET BOOKING
          </div>

          <h1
            style={{
              fontSize: "32px",
              fontWeight: "750",
              color: "#ffffff",
              margin: "0 0 10px",
            }}
          >
            Welcome Back
          </h1>

          <p style={{ color: "#94a3b8", fontSize: "14px" }}>
            Sign in to continue your event booking journey.
          </p>
        </div>

        {error && (
          <div
            style={{
              padding: "12px",
              marginBottom: "20px",
              borderRadius: "10px",
              background: "#451a1a",
              color: "#fca5a5",
              fontSize: "14px",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "22px" }}>
            <label style={labelStyle}>Email Address</label>

            <div style={{ position: "relative" }}>
              <Mail
                size={19}
                style={{
                  position: "absolute",
                  left: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#94a3b8",
                }}
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                style={inputStyle}
              />
            </div>
          </div>

          <div style={{ marginBottom: "28px" }}>
            <label style={labelStyle}>Password</label>

            <div style={{ position: "relative" }}>
              <Lock
                size={19}
                style={{
                  position: "absolute",
                  left: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#94a3b8",
                }}
              />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                style={{
                  ...inputStyle,
                  paddingRight: "48px",
                }}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "15px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  border: "none",
                  color: "#94a3b8",
                  cursor: "pointer",
                }}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              height: "54px",
              border: "none",
              borderRadius: "12px",
              background: "linear-gradient(90deg, #2563eb, #4f46e5)",
              color: "#ffffff",
              fontSize: "16px",
              fontWeight: "700",
              cursor: loading ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? "Signing In..." : "Sign In"}
            {!loading && <ArrowRight size={20} />}
          </button>
        </form>

        <div
          style={{
            textAlign: "center",
            borderTop: "1px solid #273449",
            marginTop: "28px",
            paddingTop: "24px",
          }}
        >
          <p style={{ color: "#94a3b8", fontSize: "14px" }}>
            Don't have an account?{" "}
            <Link
              to="/register"
              style={{
                color: "#60a5fa",
                fontWeight: "700",
                textDecoration: "none",
              }}
            >
              Create Account
            </Link>
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "8px",
            marginTop: "24px",
            color: "#64748b",
            fontSize: "12px",
          }}
        >
          <CalendarDays size={15} />
          Your next experience starts here.
        </div>
      </div>
    </div>
  );
}

export default Login;