import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Ticket,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CalendarDays,
  Sparkles,
  ShieldCheck,
  Zap,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });

      setSuccess("Account created successfully! Redirecting to login...");

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (err) {
      console.error("Registration Error:", err);
      console.error("Error Response:", err.response?.data);
      console.error("Status Code:", err.response?.status);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">

        {/* LEFT SIDE */}
        <div className="register-left">

          <div className="brand">
            <div className="brand-icon">
              <Ticket size={23} />
            </div>

            <span>Eventify</span>
          </div>

          <div className="left-content">
            <div className="welcome-badge">
              <Sparkles size={15} />
              <span>Your events, your experience</span>
            </div>

            <h1>
              Every great
              <br />
              experience starts
              <br />
              <span>with a ticket.</span>
            </h1>

            <p className="left-description">
              Discover exciting events, book your seats, and
              create unforgettable memories with Eventify.
            </p>

            <div className="feature-list">

              <div className="feature-item">
                <div className="feature-icon">
                  <CalendarDays size={20} />
                </div>

                <div>
                  <h4>Discover Events</h4>
                  <p>Find events that match your interests.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon">
                  <ShieldCheck size={20} />
                </div>

                <div>
                  <h4>Secure Booking</h4>
                  <p>Book your tickets with confidence.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon">
                  <Zap size={20} />
                </div>

                <div>
                  <h4>Easy Experience</h4>
                  <p>Manage all your bookings in one place.</p>
                </div>
              </div>

            </div>
          </div>

          <div className="left-footer">
            © 2026 Eventify. All rights reserved.
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="register-right">

          <div className="form-wrapper">

            <div className="form-heading">
              <div className="mobile-brand">
                <Ticket size={22} />
                <span>Eventify</span>
              </div>

              <div className="form-tag">
                <Sparkles size={14} />
                Create your account
              </div>

              <h2>Get started today</h2>

              <p>
                Join Eventify and never miss an experience.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              {/* NAME */}
              <div className="input-group">
                <label htmlFor="name">Full Name</label>

                <div className="input-wrapper">
                  <User size={19} className="input-icon" />

                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div className="input-group">
                <label htmlFor="email">Email Address</label>

                <div className="input-wrapper">
                  <Mail size={19} className="input-icon" />

                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div className="input-group">
                <label htmlFor="password">Password</label>

                <div className="input-wrapper">
                  <Lock size={19} className="input-icon" />

                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={6}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>

                <span className="password-hint">
                  Use at least 6 characters.
                </span>
              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <div className="message error-message">
                  {error}
                </div>
              )}

              {/* SUCCESS MESSAGE */}
              {success && (
                <div className="message success-message">
                  {success}
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="register-button"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="loader"></span>
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight size={19} />
                  </>
                )}
              </button>

            </form>

            <div className="divider">
              <span>Already have an account?</span>
            </div>

            <Link to="/login" className="login-link">
              Sign in to your account
              <ArrowRight size={17} />
            </Link>

            <div className="form-footer">
              By creating an account, you agree to our
              <span> Terms of Service </span>
              and
              <span> Privacy Policy.</span>
            </div>

          </div>

        </div>

      </div>

      {/* CSS */}
      <style>{`

        * {
          box-sizing: border-box;
        }

        .register-page {
          min-height: 100vh;
          width: 100%;
          background: #080d19;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 35px 20px;
          font-family: Inter, Arial, sans-serif;
          color: #ffffff;
        }

        .register-container {
          width: 100%;
          max-width: 1080px;
          min-height: 690px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #111827;
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 25px 80px rgba(0,0,0,0.45);
        }

        /* LEFT SIDE */

        .register-left {
          position: relative;
          padding: 42px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background:
            radial-gradient(circle at 10% 10%, rgba(96,165,250,0.3), transparent 35%),
            linear-gradient(145deg, #1d4ed8, #4338ca 55%, #312e81);
          overflow: hidden;
        }

        .register-left::before {
          content: "";
          position: absolute;
          width: 300px;
          height: 300px;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 50%;
          right: -120px;
          bottom: -100px;
        }

        .register-left::after {
          content: "";
          position: absolute;
          width: 200px;
          height: 200px;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 50%;
          right: -60px;
          bottom: -50px;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 23px;
          font-weight: 750;
          letter-spacing: -0.5px;
          position: relative;
          z-index: 1;
        }

        .brand-icon {
          width: 42px;
          height: 42px;
          background: rgba(255,255,255,0.17);
          border: 1px solid rgba(255,255,255,0.25);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .left-content {
          position: relative;
          z-index: 1;
          margin-top: 45px;
          margin-bottom: 35px;
        }

        .welcome-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.13);
          border: 1px solid rgba(255,255,255,0.2);
          padding: 9px 13px;
          border-radius: 30px;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 27px;
        }

        .left-content h1 {
          font-size: clamp(34px, 4vw, 43px);
          line-height: 1.2;
          letter-spacing: -1.8px;
          font-weight: 800;
          margin: 0;
        }

        .left-content h1 span {
          color: #bfdbfe;
        }

        .left-description {
          color: rgba(255,255,255,0.78);
          font-size: 14px;
          line-height: 1.8;
          margin-top: 20px;
          max-width: 390px;
        }

        .feature-list {
          display: flex;
          flex-direction: column;
          gap: 22px;
          margin-top: 35px;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .feature-icon {
          min-width: 43px;
          height: 43px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.15);
          border: 1px solid rgba(255,255,255,0.17);
        }

        .feature-item h4 {
          margin: 0 0 5px;
          font-size: 14px;
          font-weight: 700;
        }

        .feature-item p {
          margin: 0;
          color: rgba(255,255,255,0.7);
          font-size: 12px;
        }

        .left-footer {
          color: rgba(255,255,255,0.6);
          font-size: 11px;
          position: relative;
          z-index: 1;
        }

        /* RIGHT SIDE */

        .register-right {
          background: #111827;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 45px 48px;
        }

        .form-wrapper {
          width: 100%;
          max-width: 390px;
        }

        .mobile-brand {
          display: none;
        }

        .form-tag {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #93c5fd;
          background: rgba(59,130,246,0.12);
          border: 1px solid rgba(59,130,246,0.2);
          padding: 7px 12px;
          border-radius: 30px;
          font-size: 11px;
          font-weight: 650;
          margin-bottom: 17px;
        }

        .form-heading h2 {
          font-size: 30px;
          font-weight: 800;
          letter-spacing: -1px;
          margin: 0 0 10px;
          color: #f9fafb;
        }

        .form-heading p {
          font-size: 13px;
          color: #9ca3af;
          margin: 0 0 30px;
          line-height: 1.6;
        }

        .input-group {
          margin-bottom: 21px;
        }

        .input-group label {
          display: block;
          color: #e5e7eb;
          font-size: 12px;
          font-weight: 650;
          margin-bottom: 9px;
        }

        .input-wrapper {
          width: 100%;
          height: 53px;
          display: flex;
          align-items: center;
          position: relative;
          border: 1px solid #374151;
          background: #0b1220;
          border-radius: 11px;
          transition: 0.2s ease;
        }

        .input-wrapper:focus-within {
          border-color: #60a5fa;
          box-shadow: 0 0 0 3px rgba(96,165,250,0.12);
        }

        .input-icon {
          position: absolute;
          left: 16px;
          color: #6b7280;
          pointer-events: none;
        }

        .input-wrapper input {
          width: 100%;
          height: 100%;
          border: none;
          outline: none;
          background: transparent;
          color: #f9fafb;
          font-size: 13px;
          padding: 0 45px;
        }

        .input-wrapper input::placeholder {
          color: #6b7280;
        }

        .input-wrapper input:-webkit-autofill {
          -webkit-text-fill-color: #ffffff;
          transition: background-color 5000s ease-in-out 0s;
        }

        .password-toggle {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: transparent;
          color: #9ca3af;
          cursor: pointer;
          display: flex;
          align-items: center;
          padding: 5px;
        }

        .password-toggle:hover {
          color: #ffffff;
        }

        .password-hint {
          display: block;
          color: #6b7280;
          font-size: 10px;
          margin-top: 7px;
        }

        .message {
          padding: 12px 14px;
          border-radius: 9px;
          font-size: 12px;
          line-height: 1.5;
          margin-bottom: 17px;
        }

        .error-message {
          color: #fca5a5;
          background: rgba(239,68,68,0.1);
          border: 1px solid rgba(239,68,68,0.25);
        }

        .success-message {
          color: #86efac;
          background: rgba(34,197,94,0.1);
          border: 1px solid rgba(34,197,94,0.25);
        }

        .register-button {
          width: 100%;
          height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          border: none;
          border-radius: 11px;
          background: linear-gradient(100deg, #2563eb, #4f46e5);
          color: #ffffff;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          margin-top: 8px;
          transition: 0.2s ease;
        }

        .register-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 9px 25px rgba(37,99,235,0.25);
        }

        .register-button:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .loader {
          width: 17px;
          height: 17px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .divider {
          display: flex;
          align-items: center;
          gap: 13px;
          margin: 26px 0 19px;
        }

        .divider::before,
        .divider::after {
          content: "";
          flex: 1;
          height: 1px;
          background: #374151;
        }

        .divider span {
          color: #9ca3af;
          font-size: 11px;
          white-space: nowrap;
        }

        .login-link {
          width: 100%;
          height: 49px;
          border: 1px solid #374151;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: #dbeafe;
          text-decoration: none;
          font-size: 12px;
          font-weight: 650;
          transition: 0.2s ease;
        }

        .login-link:hover {
          background: rgba(59,130,246,0.1);
          border-color: #60a5fa;
        }

        .form-footer {
          text-align: center;
          color: #6b7280;
          font-size: 10px;
          line-height: 1.8;
          margin-top: 24px;
        }

        .form-footer span {
          color: #93c5fd;
        }

        /* RESPONSIVE */

        @media (max-width: 850px) {
          .register-container {
            max-width: 550px;
            grid-template-columns: 1fr;
          }

          .register-left {
            display: none;
          }

          .register-right {
            padding: 45px 35px;
          }

          .mobile-brand {
            display: flex;
            align-items: center;
            gap: 10px;
            color: #93c5fd;
            font-size: 21px;
            font-weight: 750;
            margin-bottom: 30px;
          }
        }

        @media (max-width: 480px) {
          .register-page {
            padding: 15px;
          }

          .register-container {
            border-radius: 17px;
          }

          .register-right {
            padding: 35px 22px;
          }

          .form-heading h2 {
            font-size: 26px;
          }
        }

      `}</style>
    </div>
  );
}

export default Register;