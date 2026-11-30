
import React, { useEffect, useState } from "react";
import "./CustomerReservationHistory.css";

function CustomerReservationHistory({ customer, onBack }) {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editingReservation, setEditingReservation] = useState(null);
  const [saving, setSaving] = useState(false);

  // Retrieve reservations of the logged-in customer
  const fetchReservations = async () => {
    try {
      setLoading(true);
      setError("");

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

  useEffect(() => {
    fetchReservations();
  }, [customer.token]);

  // Format reservation dates for display
  const formatDate = (date) => {
    const dateString = typeof date === "string"
      ? date.slice(0, 10)
      : new Date(date).toISOString().slice(0, 10);

    const [year, month, day] = dateString.split("-");

    return new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
    ).toLocaleDateString("en-PH", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  // Open reservation edit form
  const handleEdit = (reservation) => {
    setMessage("");
    setEditingReservation({
      ...reservation,
      check_in: String(reservation.check_in).slice(0, 10),
      check_out: String(reservation.check_out).slice(0, 10),
      guests: reservation.guests,
      special_requests: reservation.special_requests || ""
    });
  };

  // Save updated reservation
  const handleUpdate = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await fetch(
        `http://localhost:3000/api/reservations/${editingReservation.reservation_id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${customer.token}`
          },
          body: JSON.stringify({
            check_in: editingReservation.check_in,
            check_out: editingReservation.check_out,
            guests: Number(editingReservation.guests),
            special_requests: editingReservation.special_requests
          })
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update reservation.");
      }

      setMessage("Reservation updated successfully!");
      setEditingReservation(null);
      await fetchReservations();

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Cancel pending reservation
  const handleCancel = async (reservationId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this reservation?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      const response = await fetch(
        `http://localhost:3000/api/reservations/${reservationId}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${customer.token}`
          }
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to cancel reservation.");
      }

      setMessage("Reservation cancelled successfully!");
      await fetchReservations();

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="reservation-history-page">

      <header className="reservation-history-header">
        <h2>Bella Beach Resort</h2>
        <span>My Reservation Records</span>
      </header>

      <section className="reservation-history-content">
        <h1>My Reservations</h1>

        <p>View and manage your reservation records.</p>

        {message && (
          <p className="reservation-history-success">{message}</p>
        )}

        {error && (
          <p className="reservation-history-error">{error}</p>
        )}

        {loading && <p>Loading reservations...</p>}

        {!loading && !error && reservations.length === 0 && (
          <p>You have no reservation records yet.</p>
        )}

        {!loading && reservations.length > 0 && (
          <div className="reservation-history-table-container">
            <table className="reservation-history-table">
              <thead>
                <tr>
                  <th>Reservation ID</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                  <th>Guests</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {reservations.map((reservation) => (
                  <tr key={reservation.reservation_id}>
                    <td>{reservation.reservation_id}</td>
                    <td>{formatDate(reservation.check_in)}</td>
                    <td>{formatDate(reservation.check_out)}</td>
                    <td>{reservation.guests}</td>
                    <td>
                      <span
                        className={`reservation-status ${reservation.status?.toLowerCase()}`}
                      >
                        {reservation.status}
                      </span>
                    </td>
                    <td>
                      {reservation.status === "pending" ? (
                        <>
                          <button
                            type="button"
                            className="reservation-edit-button"
                            onClick={() => handleEdit(reservation)}
                          >
                            Update
                          </button>

                          <button
                            type="button"
                            className="reservation-cancel-button"
                            onClick={() => handleCancel(reservation.reservation_id)}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <span>Not available</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {editingReservation && (
          <form
            className="reservation-edit-form"
            onSubmit={handleUpdate}
          >
            <h2>Update Reservation #{editingReservation.reservation_id}</h2>

            <label>Check-in Date</label>
            <input
              type="date"
              value={editingReservation.check_in}
              min={new Date().toLocaleDateString("en-CA")}
              onChange={(event) =>
                setEditingReservation({
                  ...editingReservation,
                  check_in: event.target.value
                })
              }
              required
            />

            <label>Check-out Date</label>
            <input
              type="date"
              value={editingReservation.check_out}
              min={editingReservation.check_in || new Date().toLocaleDateString("en-CA")}
              onChange={(event) =>
                setEditingReservation({
                  ...editingReservation,
                  check_out: event.target.value
                })
              }
              required
            />

            <label>Number of Guests</label>
            <input
              type="number"
              min="1"
              value={editingReservation.guests}
              onChange={(event) =>
                setEditingReservation({
                  ...editingReservation,
                  guests: event.target.value
                })
              }
              required
            />

            <label>Special Requests</label>
            <textarea
              value={editingReservation.special_requests}
              onChange={(event) =>
                setEditingReservation({
                  ...editingReservation,
                  special_requests: event.target.value
                })
              }
            />

            <button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={() => setEditingReservation(null)}
              disabled={saving}
            >
              Cancel Editing
            </button>
          </form>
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
