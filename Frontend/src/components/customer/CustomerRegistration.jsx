import React, { useState } from "react";
import "./CustomerRegistration.css";
import beachImage from "../../assets/bella-beach.jpg";

function CustomerRegistration({ onBackToLogin, onRegisterSuccess }) {

  // Store customer information
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact_number: "",
    password: ""
  });

  const [pendingCustomer, setPendingCustomer] = useState(null);
  const [otp, setOtp] = useState("");
  const [showOTPForm, setShowOTPForm] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  // Show or hide password
  const [showPassword, setShowPassword] = useState(false);

  // Update registration form values
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Accept only 11-digit Philippine mobile numbers starting with 09
  const handleContactNumberChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 11);

    setFormData({
      ...formData,
      contact_number: value
    });
  };

  // Submit customer registration
  const handleRegister = async (e) => {
    e.preventDefault();

    setMessage("");

    // Validate Philippine mobile number
    if (!/^09\d{9}$/.test(formData.contact_number)) {
      setMessage("Please enter a valid 11-digit mobile number starting with 09.");
      setMessageType("error");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:3000/api/customers/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Registration failed.");
        setMessageType("error");
        return;
      }

      setPendingCustomer(data.data);
      setShowOTPForm(true);

      setMessage("A verification code has been sent to your email.");
      setMessageType("success");

    } catch (error) {
      setMessage("Unable to connect to the server.");
      setMessageType("error");

    } finally {
      setLoading(false);
    }
  };

  // Verify customer email using OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:3000/api/customers/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: pendingCustomer.email,
            otp: otp
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "OTP verification failed.");
        setMessageType("error");
        return;
      }

      window.alert("Email verified successfully! Please log in to continue.");

      onBackToLogin();

    } catch (error) {
      setMessage("Unable to connect to the server.");
      setMessageType("error");

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="customer-register-page">
      <section className="customer-register-container">

        {/* Beach image section */}
        <div className="customer-register-image">
          <img src={beachImage} alt="Bella Beach Resort" />

          <div className="customer-image-overlay">
            <h1>Bella Beach Resort</h1>
            <p>
              Escape the everyday and enjoy the beauty of the beach.
              Relax, recharge, and create unforgettable moments.
            </p>
          </div>
        </div>

        {/* Registration and OTP section */}
        <div className="customer-register-content">

          <span className="customer-register-label">
            BELLA BEACH RESORT
          </span>

          {showOTPForm ? (
            <>
              {/* OTP Verification Form */}
              <h2>Verify Your Email</h2>

              <p className="customer-register-subtitle">
                We sent a 6-digit verification code to:
                <br />
                <strong>{pendingCustomer?.email}</strong>
              </p>

              <form onSubmit={handleVerifyOTP}>

                <label>Verification Code</label>

                <input
                  type="text"
                  name="otp"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  inputMode="numeric"
                  maxLength={6}
                  required
                />

                {message && (
                  <p className={`customer-register-message ${messageType}`}>
                    {message}
                  </p>
                )}

                <button type="submit" disabled={loading || otp.length !== 6}>
                  {loading ? "Verifying..." : "Verify Email"}
                </button>

              </form>
            </>
          ) : (
            <>
              {/* Customer Registration Form */}
              <h2>Create Account</h2>

              <p className="customer-register-subtitle">
                Register your account and enjoy your stay with us.
              </p>

              <form onSubmit={handleRegister} autoComplete="off">

                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="off"
                  required
                />

                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="off"
                  required
                />

                <label>Mobile Number</label>
                <input
                  type="tel"
                  name="contact_number"
                  placeholder="09XXXXXXXXX"
                  value={formData.contact_number}
                  onChange={handleContactNumberChange}
                  inputMode="numeric"
                  pattern="09[0-9]{9}"
                  maxLength={11}
                  minLength={11}
                  title="Enter an 11-digit Philippine mobile number starting with 09."
                  autoComplete="off"
                  required
                />

                <label>Password</label>

                <div className="customer-password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="At least 8 characters and 1 special character"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />

                  <button
                    type="button"
                    className="customer-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      // Password visible - open eye
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    ) : (
                      // Password hidden - crossed eye
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 3l18 18" />
                        <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                        <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 8.5 5 9 7" />
                        <path d="M6.2 6.2C4 7.6 2.4 10 2 12c.5 2 4 7 10 7" />
                      </svg>
                    )}
                  </button>
                </div>

                {/* Display registration message */}
                {message && (
                  <p className={`customer-register-message ${messageType}`}>
                    {message}
                  </p>
                )}

                {/* Submit registration */}
                <button type="submit" disabled={loading}>
                  {loading ? "Creating Account..." : "Create Account"}
                </button>

              </form>
            </>
          )}

          {/* Return to login page */}
          {!showOTPForm && (
            <p className="customer-register-login">
              Already have an account?{" "}
              <button type="button" onClick={onBackToLogin}>
                Sign In
              </button>
            </p>
          )}

          {/* Page footer */}
          <p className="customer-register-footer">
            Bella Beach Resort Management System
          </p>

        </div>
      </section>
    </main>
  );
}

export default CustomerRegistration;
