import React, { useEffect, useState } from 'react';
import './StaffCleaningNotification.css';

function StaffCleaningNotification({ staff, onSelectNotification }) {

    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    const staffId = staff?.staff_id;

    useEffect(() => {
        if (!staffId) return;

        const fetchNotifications = async () => {
            try {
                const response = await fetch(
                    `http://localhost:3000/api/staff/cleaning-notifications/${staffId}`
                );

                const result = await response.json();

                if (result.success) {
                    setNotifications(result.notifications || []);
                }

            } catch (error) {
                console.log('Error fetching notifications:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchNotifications();

    }, [staffId]);

    if (loading) {
        return <p>Loading notifications...</p>;
    }

    return (
        <div className="staff-cleaning-notifications">

            <h2>Cleaning Notifications</h2>

            {notifications.length === 0 ? (
                <p>No new cleaning notifications.</p>
            ) : (
                notifications.map((notification) => (
                    <button
                        type="button"
                        className="cleaning-notification-card"
                        key={notification.cleaning_id}
                        onClick={() => {
                            console.log(
                                'Clicked notification:',
                                notification.cleaning_id
                            );

                            onSelectNotification?.(
                                notification.cleaning_id
                            );
                        }}
                    >
                        <h3>New Cleaning Request</h3>

                        <p>{notification.description}</p>

                        <p>
                            Request Date: {
                                new Date(notification.created_at)
                                    .toLocaleDateString()
                            }
                        </p>

                        <p>
                            Status: {notification.status}
                        </p>

                        <span className="notification-click-label">
                            Click to view cleaning task
                        </span>

                    </button>
                ))
            )}

        </div>
    );
}

export default StaffCleaningNotification;
