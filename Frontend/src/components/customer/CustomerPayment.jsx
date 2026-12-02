import React, { useEffect, useState } from "react";
import "./CustomerPayment.css";

function CustomerPayment({ onBack }) {
  const [paymentInfo, setPaymentInfo] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Retrieve payment information saved by Admin
  useEffect(() => {
    const fetchPaymentInfo = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/payment");
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error("Failed to load payment information.");
        }

        setPaymentInfo(result.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPaymentInfo();
  }, []);

  return (
    <div className="customer-payment-page">
      <header className="customer-payment-header">
        <h2>Resort Payment Information</h2>
        <button onClick={onBack}>Back</button>
      </header>

      <main className="customer-payment-content">
        <h3>Available Payment Methods</h3>
        <p>Here are the official payment details provided by Bella Beach Resort.</p>

        {loading && <p>Loading payment information...</p>}

        {error && <p className="payment-error">{error}</p>}

        {!loading && !error && paymentInfo.length === 0 && (
          <p>No payment information available yet.</p>
        )}

        <div className="customer-payment-list">
          {paymentInfo.map((payment) => (
            <div className="customer-payment-card" key={payment.payment_id}>
              <h3>{payment.payment_method}</h3>

              <p>
                <strong>Account Name:</strong>{" "}
                {payment.account_name || "Not provided"}
              </p>

              <p>
                <strong>Account Number:</strong>{" "}
                {payment.account_number || "Not provided"}
              </p>

              {payment.qr_image && (
                <div className="customer-payment-qr">
                  <p><strong>QR Code:</strong></p>
                  <img
                    src={`http://localhost:3000/uploads/${payment.qr_image}`}
                    alt={`${payment.payment_method} QR Code`}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default CustomerPayment;