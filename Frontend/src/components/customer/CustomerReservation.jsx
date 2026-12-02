
import React, { useEffect, useState } from "react";
import "./CustomerReservation.css";

function CustomerReservation({ customer, onBack }) {

  const [formData, setFormData] = useState({
    check_in: "",
    check_out: "",
    guests: 1,
    special_requests: ""
  });

  const [message, setMessage] = useState("");
  const [reservation, setReservation] = useState(null);
  const [saving, setSaving] = useState(false);

  // Payment information states
  const [paymentInfo, setPaymentInfo] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [paymentLoading, setPaymentLoading] = useState(true);
  const [paymentError, setPaymentError] = useState("");
  const [copyMessage, setCopyMessage] = useState("");

  // Get today's date
  const today = new Date();
  const minDate =
    `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  // Retrieve payment information saved by Admin
  useEffect(() => {
    const fetchPaymentInfo = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/api/payment"
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error("Failed to load payment information.");
        }

        const payments = Array.isArray(result.data)
          ? result.data
          : [];

        // Arrange available payment methods
        const preferredOrder = ["gcash", "maya", "maribank"];

        const sortedPayments = [...payments].sort((a, b) => {
          const aIndex = preferredOrder.indexOf(
            a.payment_method.toLowerCase().replace(/\s/g, "")
          );

          const bIndex = preferredOrder.indexOf(
            b.payment_method.toLowerCase().replace(/\s/g, "")
          );

          return (aIndex === -1 ? 999 : aIndex) -
                 (bIndex === -1 ? 999 : bIndex);
        });

        setPaymentInfo(sortedPayments);

      } catch (error) {
        setPaymentError(error.message);
      } finally {
        setPaymentLoading(false);
      }
    };

    fetchPaymentInfo();
  }, []);

  // Handle reservation form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Copy selected account number
  const handleCopyAccount = async () => {
    if (!selectedPayment?.account_number) {
      return;
    }

    try {
      await navigator.clipboard.writeText(
        selectedPayment.account_number
      );

      setCopyMessage("Account number copied successfully!");

    } catch (error) {
      setCopyMessage("Unable to copy account number.");
    }
  };

  // Submit reservation
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");
      setReservation(null);

      if (!formData.check_in || !formData.check_out) {
        throw new Error("Please select your check-in and check-out dates.");
      }

      if (formData.check_in < minDate) {
        throw new Error("Check-in date cannot be in the past.");
      }

      if (formData.check_out <= formData.check_in) {
        throw new Error("Check-out date must be after check-in date.");
      }

      if (
        !Number.isInteger(Number(formData.guests)) ||
        Number(formData.guests) < 1
      ) {
        throw new Error("Number of guests must be a positive whole number.");
      }

      const response = await fetch(
        "http://localhost:3000/api/reservations",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${customer.token}`
          },
          body: JSON.stringify({
            ...formData,
            guests: Number(formData.guests)
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Reservation submission failed.");
      }

      setReservation(result.data);
      setMessage(result.message);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="customer-reservation">

      <div className="reservation-container">

        <header className="reservation-header">
          <p className="reservation-subtitle">BELLA BEACH RESORT</p>
          <h1>Make a Reservation</h1>
          <p>
            Plan your stay with us. Enter your preferred reservation details below.
          </p>
        </header>

        <section className="reservation-card">

          <h2>Reservation Details</h2>
          <p className="reservation-description">
            Please complete the form to submit your reservation request.
          </p>

          {message && (
            <p className={`reservation-message ${reservation ? "success" : "error"}`}>
              {message}
            </p>
          )}

          {reservation && (
            <div className="reservation-result">
              <p>
                <strong>Reservation ID:</strong> {reservation.reservation_id}
              </p>
              <p>
                <strong>Status:</strong> {reservation.status}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="reservation-field">
              <label htmlFor="check_in">Check-in Date</label>
              <input
                id="check_in"
                type="date"
                name="check_in"
                min={minDate}
                value={formData.check_in}
                onChange={handleChange}
                required
              />
            </div>

            <div className="reservation-field">
              <label htmlFor="check_out">Check-out Date</label>
              <input
                id="check_out"
                type="date"
                name="check_out"
                min={formData.check_in || minDate}
                value={formData.check_out}
                onChange={handleChange}
                required
              />
            </div>

            <div className="reservation-field">
              <label htmlFor="guests">Number of Guests</label>
              <input
                id="guests"
                type="number"
                name="guests"
                min="1"
                step="1"
                value={formData.guests}
                onChange={handleChange}
                required
              />
            </div>

            <div className="reservation-field">
              <label htmlFor="special_requests">Special Requests</label>
              <textarea
                id="special_requests"
                name="special_requests"
                value={formData.special_requests}
                onChange={handleChange}
                placeholder="Enter any special requests (optional)"
                rows="4"
              />
            </div>

            {/* Payment Information Section */}
            <section className="reservation-payment-section">

              <h2>Payment Information</h2>

              <p className="reservation-payment-description">
                Select your preferred payment method to view the official
                payment details provided by Bella Beach Resort.
              </p>

              {paymentLoading && (
                <p>Loading payment methods...</p>
              )}

              {paymentError && (
                <p className="payment-error">{paymentError}</p>
              )}

              {!paymentLoading && !paymentError && paymentInfo.length === 0 && (
                <p>No payment methods are available yet.</p>
              )}

              {!paymentLoading && paymentInfo.length > 0 && (
                <>
                  <div className="reservation-payment-options">
                    {paymentInfo.map((payment) => (
                      <button
                        type="button"
                        key={payment.payment_id}
                        className={`reservation-payment-option ${
                          selectedPayment?.payment_id === payment.payment_id
                            ? "active"
                            : ""
                        }`}
                        onClick={() => {
                          setSelectedPayment(payment);
                          setCopyMessage("");
                        }}
                      >
                        {payment.payment_method}
                      </button>
                    ))}
                  </div>

                  {selectedPayment && (
                    <div className="reservation-payment-details">

                      <h3>{selectedPayment.payment_method}</h3>

                      <div className="reservation-payment-account">
                        <p>
                          <strong>Account Name</strong>
                          <span>
                            {selectedPayment.account_name || "Not provided"}
                          </span>
                        </p>

                        <p>
                          <strong>Account Number</strong>
                          <span>
                            {selectedPayment.account_number || "Not provided"}
                          </span>
                        </p>

                        {selectedPayment.account_number && (
                          <button
                            type="button"
                            className="reservation-copy-button"
                            onClick={handleCopyAccount}
                          >
                            Copy Account Number
                          </button>
                        )}

                        {copyMessage && (
                          <p className="reservation-copy-message">
                            {copyMessage}
                          </p>
                        )}
                      </div>

                      {selectedPayment.qr_image && (
                        <div className="reservation-payment-qr">
                          <p><strong>Scan QR Code</strong></p>

                          <img
                            src={`http://localhost:3000/uploads/${selectedPayment.qr_image}`}
                            alt={`${selectedPayment.payment_method} QR Code`}
                          />
                        </div>
                      )}

                    </div>
                  )}
                </>
              )}

              <p className="reservation-payment-note">
                Payment details are displayed for reference only.
                Your reservation will still be submitted separately.
              </p>

            </section>

            <div className="reservation-buttons">

              <button
                type="submit"
                className="reservation-submit"
                disabled={saving}
              >
                {saving ? "Submitting..." : "Submit Reservation"}
              </button>

              <button
                type="button"
                className="reservation-back"
                onClick={onBack}
              >
                Back
              </button>

            </div>

          </form>

        </section>

      </div>

    </main>
  );
}

export default CustomerReservation;
