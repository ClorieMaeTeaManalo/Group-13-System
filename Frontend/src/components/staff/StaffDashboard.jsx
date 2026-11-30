import React, { useState } from 'react';
import AssignedCleaningTasks from './AssignedCleaningTask.jsx';
import CleaningReportForm from './CleaningReportForm.jsx';
import MaintenanceReportForm from './MaintenanceReportForm.jsx';
import './StaffDashboard.css';

function StaffDashboard({ staff }) {

    const [activeSection, setActiveSection] = useState('dashboard');

    // Notification count placeholder
    const notificationCount = 0;

    const goBack = () => {
        setActiveSection('dashboard');
    };

    return (
        <div className="staff-dashboard">

            {activeSection === 'dashboard' && (
                <>
                    <div className="staff-dashboard-header">
                        <h1>Bella Beach Resort</h1>
                        <h2>Welcome back, Staff!</h2>
                        <p>Staff Portal</p>
                    </div>

                    <div className="staff-dashboard-cards">

                        {/* Assigned Cleaning Tasks */}
                        <div
                            className="staff-dashboard-card"
                            onClick={() => setActiveSection('tasks')}
                        >
                            {notificationCount > 0 && (
                                <span className="notification-badge">
                                    {notificationCount}
                                </span>
                            )}

                            <div className="staff-card-icon">🧹</div>
                            <h3>Assigned Cleaning Tasks</h3>
                            <span className="staff-card-arrow">→</span>
                        </div>

                        {/* Cleaning Reports */}
                        <div
                            className="staff-dashboard-card"
                            onClick={() => setActiveSection('cleaning')}
                        >
                            <div className="staff-card-icon">📋</div>
                            <h3>Cleaning Reports</h3>
                            <span className="staff-card-arrow">→</span>
                        </div>

                        {/* Maintenance Reports */}
                        <div
                            className="staff-dashboard-card"
                            onClick={() => setActiveSection('maintenance')}
                        >
                            <div className="staff-card-icon">🔧</div>
                            <h3>Maintenance Reports</h3>
                            <span className="staff-card-arrow">→</span>
                        </div>

                    </div>
                </>
            )}

            {activeSection !== 'dashboard' && (
                <div className="staff-section-content">

                    <button
                        className="staff-back-button"
                        onClick={goBack}
                    >
                        ← Back
                    </button>

                    {activeSection === 'tasks' && (
                        <AssignedCleaningTasks staff={staff} />
                    )}

                    {activeSection === 'cleaning' && (
                        <CleaningReportForm staff={staff} />
                    )}

                    {activeSection === 'maintenance' && (
                        <MaintenanceReportForm
                            staffId={staff?.staff_id}
                        />
                    )}

                </div>
            )}

        </div>
    );
}

export default StaffDashboard;
