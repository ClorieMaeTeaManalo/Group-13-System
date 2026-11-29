
import React from "react";
import "./CustomerDashboard.css";

function CustomerDashboard({
  customer,
  reservations = [],
  onGoHome,
  onLogout,
  onOpenProfile,
  onOpenReservation,
  onOpenReservationHistory
}) {

  // Count reservation records by status
  const totalReservations = reservations.length;

  const pendingReservations = reservations.filter(
    (reservation) => reservation.status?.toLowerCase() === "pending"
  ).length;

  const confirmedReservations = reservations.filter(
    (reservation) => reservation.status?.toLowerCase() === "confirmed"
  ).length;

  const cancelledReservations = reservations.filter(
    (reservation) => reservation.status?.toLowerCase() === "cancelled"
  ).length;

  return (
    <main className="customer-dashboard">

      {/* Sidebar */}
      <aside className="customer-sidebar">

        <div className="customer-sidebar-brand">
          <h2>Bella Beach</h2>
          <span>Resort</span>
        </div>

        <p className="customer-sidebar-label">
          CUSTOMER MENU
        </p>

        <nav className="customer-sidebar-nav">

          <button onClick={onGoHome}>
            <span>⌂</span> Home
          </button>

          <button onClick={onOpenProfile}>
            <span>♙</span> My Profile
          </button>

          <button onClick={onOpenReservation}>
            <span>＋</span> Make a Reservation
          </button>

          <button onClick={onOpenReservationHistory}>
            <span>▤</span> My Reservations
          </button>

        </nav>

        {/* Logout */}
        <button
          className="customer-sidebar-logout"
          onClick={onLogout}
        >
          <span>↪</span> Logout
        </button>

      </aside>

      {/* Main Dashboard */}
      <section className="customer-dashboard-main">

        {/* Topbar */}
        <header className="customer-dashboard-topbar">
          <span>Customer Portal</span>

          <span>
            {customer?.name || "Customer"}
          </span>
        </header>

        {/* Dashboard Content */}
        <div className="customer-dashboard-content">

          {/* Welcome Banner */}
          <div className="customer-welcome-banner">

            <h1>
              Welcome back, {customer?.name || "Customer"}!
            </h1>

            <p>
              We're glad to have you at Bella Beach Resort.
              Enjoy exploring your customer portal!
            </p>

          </div>

          {/* Reservation Summary */}
          <div className="customer-reservation-summary">

            <h2>Reservation Overview</h2>

            <div className="customer-summary-grid">

              <div className="customer-summary-card">
                <span>Total Reservations</span>
                <h3>{totalReservations}</h3>
              </div>

              <div className="customer-summary-card pending-card">
                <span>Pending</span>
                <h3>{pendingReservations}</h3>
              </div>

              <div className="customer-summary-card confirmed-card">
                <span>Confirmed</span>
                <h3>{confirmedReservations}</h3>
              </div>

              <div className="customer-summary-card cancelled-card">
                <span>Cancelled</span>
                <h3>{cancelledReservations}</h3>
              </div>

            </div>

          </div>

          {/* Dashboard Card */}
          <div className="customer-dashboard-card">

            <h2>Customer Dashboard</h2>

            <p>
              Your account has been successfully created.
            </p>

            {/* Dashboard Actions */}
            <div className="customer-dashboard-actions">

              <button
                className="customer-profile-button"
                onClick={onOpenProfile}
              >
                My Profile
              </button>

              <button
                className="customer-profile-button"
                onClick={onOpenReservation}
              >
                Make a Reservation
              </button>

              <button
                className="customer-profile-button"
                onClick={onOpenReservationHistory}
              >
                View My Reservations
              </button>

            </div>

          </div>

        </div>

        {/* Footer */}
        <footer className="customer-dashboard-footer">
          Bella Beach Resort Management System
        </footer>

      </section>

    </main>
  );
}

export default CustomerDashboard;
