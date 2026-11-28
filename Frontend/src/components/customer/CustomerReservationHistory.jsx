
import React, { useEffect, useState } from "react";
import "./CustomerReservationHistory.css";

function CustomerReservationHistory({ customer, onBack }) {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Retrieve reservations of the logged-in customer
  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/api/reservations",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${customer.token}`
            }
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Failed to retrieve reservations."
          );
        }

        setReservations(result.data || []);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReservations();
  }, [customer.token]);

  // Format reservation dates
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-PH", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "Asia/Manila"
    });
  };

  return (
    <main className="reservation-history-page">

      <header className="reservation-history-header">
        <h2>Bella Beach Resort</h2>
        <span>My Reservation Records</span>
      </header>

      <section className="reservation-history-content">
        <h1>My Reservations</h1>

        <p>View your reservation history and current status.</p>

        {loading && <p>Loading reservations...</p>}

        {error && (
          <p className="reservation-history-error">{error}</p>
        )}

        {!loading && !error && reservations.length === 0 && (
          <p>You have no reservation records yet.</p>
        )}

        {!loading && !error && reservations.length > 0 && (
          <div className="reservation-history-table-container">
            <table className="reservation-history-table">
              <thead>
                <tr>
                  <th>Reservation ID</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {reservations.map((reservation) => (
                  <tr key={reservation.reservation_id}>
                    <td>{reservation.reservation_id}</td>
                    <td>{formatDate(reservation.check_in)}</td>
                    <td>{formatDate(reservation.check_out)}</td>
                    <td>
                      <span
                        className={`reservation-status ${reservation.status?.toLowerCase()}`}
                      >
                        {reservation.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <button
          className="reservation-history-back-button"
          onClick={onBack}
        >
          Back to Dashboard
        </button>
      </section>

      <footer className="reservation-history-footer">
        Bella Beach Resort Management System
      </footer>

    </main>
  );
}

export default CustomerReservationHistory;
