import React, { useEffect, useState } from 'react';

import MainLogin from './components/admin/MainLogin.jsx';
import AdminDashboard from './components/admin/AdminDashboard.jsx';
import Home from './components/Home.jsx';

import CustomerRegistration from './components/customer/CustomerRegistration.jsx';
import CustomerProfile from './components/customer/CustomerProfile.jsx';
import CustomerReservation from './components/customer/CustomerReservation.jsx';
import CustomerPayment from './components/customer/CustomerPayment.jsx';

import StaffDashboard from './components/staff/StaffDashboard.jsx';

function App() {
  // Store logged-in administrator
  const [admin, setAdmin] = useState(null);

  // Store logged-in customer
  const [customer, setCustomer] = useState(null);

  // Store current page
  const [currentPage, setCurrentPage] = useState(
    window.location.pathname
  );

  // Store logged-in staff
  const [staff, setStaff] = useState(null);

  // Store customer reservation records
  const [reservations, setReservations] = useState([]);

  // Fetch customer reservation records
  useEffect(() => {
    const fetchCustomerReservations = async () => {
      if (!customer?.token || customer.role !== 'customer') {
        setReservations([]);
        return;
      }

      try {
        const response = await fetch(
          'http://localhost:3000/api/reservations',
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${customer.token}`
            }
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || 'Failed to retrieve reservations.'
          );
        }

        setReservations(result.data || []);

      } catch (error) {
        console.error('Failed to fetch customer reservations:', error);
        setReservations([]);
      }
    };

    fetchCustomerReservations();
  }, [customer?.token, customer?.role, currentPage]);

  // Display administrator dashboard
  if (admin) {
    return (
      <AdminDashboard
        onLogout={() => {
          setAdmin(null);

          window.history.pushState({}, '', '/');
          setCurrentPage('/');
        }}
      />
    );
  }

  // Display customer pages
  if (customer) {

    // Display customer reservation page
    if (currentPage === '/customer-reservation') {
      return (
        <CustomerReservation
          customer={customer}
          onBack={() => {
            window.history.pushState({}, '', '/');
            setCurrentPage('/');
          }}
        />
      );
    }

    // Display customer payment information
    if (currentPage === '/customer-payment') {
      return (
        <CustomerPayment
          onBack={() => {
            window.history.pushState({}, '', '/');
            setCurrentPage('/');
          }}
        />
      );
    }

    // Display customer profile page
    if (currentPage === '/customer-profile') {
      return (
        <CustomerProfile
          customer={customer}
          onBack={() => {
            window.history.pushState({}, '', '/');
            setCurrentPage('/');
          }}
        />
      );
    }

    // Display customer homepage
    return (
      <Home
        customer={customer}

        onOpenLogin={() => {
          window.history.pushState({}, '', '/login');
          setCurrentPage('/login');
        }}

        onOpenReservation={() => {
          window.history.pushState({}, '', '/customer-reservation');
          setCurrentPage('/customer-reservation');
        }}

        onOpenReservationHistory={() => {
          window.history.pushState({}, '', '/customer-reservations');
          setCurrentPage('/customer-reservations');
        }}

        onOpenProfile={() => {
          window.history.pushState({}, '', '/customer-profile');
          setCurrentPage('/customer-profile');
        }}

        onOpenPayment={() => {
          window.history.pushState({}, '', '/customer-payment');
          setCurrentPage('/customer-payment');
        }}

        onLogout={() => {
          setCustomer(null);
          setReservations([]);

          window.history.pushState({}, '', '/');
          setCurrentPage('/');
        }}
      />
    );
  }

  // Display staff dashboard
  if (staff) {
    return <StaffDashboard staff={staff} />;
  }

  // Display customer registration page
  if (currentPage === '/register') {
    return (
      <CustomerRegistration
        onBackToLogin={() => {
          window.history.pushState({}, '', '/login');
          setCurrentPage('/login');
        }}
        onRegisterSuccess={(customerData) => {
          setCustomer({
            ...customerData,
            role: 'customer'
          });

          window.history.pushState({}, '', '/');
          setCurrentPage('/');
        }}
      />
    );
  }

  // Display login page
  if (currentPage === '/login') {
    return (
      <MainLogin
        onLoginSuccess={(userData) => {
          if (userData.role === 'admin') {
            setAdmin(userData);
          } else if (userData.role === 'customer') {
            setCustomer(userData);

            window.history.pushState({}, '', '/');
            setCurrentPage('/');
          } else if (userData.role === 'staff') {
            setStaff(userData);
          }
        }}
      />
    );
  }

  // Display public homepage
  return (
    <Home
      onOpenLogin={() => {
        window.history.pushState({}, '', '/login');
        setCurrentPage('/login');
      }}
    />
  );
}

export default App;
