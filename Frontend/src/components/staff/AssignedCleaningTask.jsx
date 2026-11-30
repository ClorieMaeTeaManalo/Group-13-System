import React, { useEffect, useState } from 'react';
import './AssignedCleaningTask.css';

import CleaningTaskStatus from './CleaningTaskStatus';

function AssignedCleaningTasks({ staff, selectedTaskId }) {

    const [tasks, setTasks] = useState([]);

    const staffId = staff?.staff_id;

    useEffect(() => {
    if (!selectedTaskId || tasks.length === 0) return;

    const selectedTask = document.getElementById(
        `cleaning-task-${selectedTaskId}`
    );

    if (selectedTask) {
        selectedTask.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}, [selectedTaskId, tasks]);

    // Get assigned cleaning tasks
    useEffect(() => {

        if (!staffId) return;

        fetch(`http://localhost:3000/api/staff/cleaning-tasks/${staffId}`)
            .then(response => response.json())
            .then(result => {
                if (result.success) {
                    setTasks(result.data || []);
                }
            })
            .catch(error => {
                console.log('Error fetching cleaning tasks:', error);
            });

    }, [staffId]);

    return (
        <div className="assigned-tasks-page">

            {/* Assigned Cleaning Tasks */}
            <div className="staff-task-section">

                <h2>Assigned Cleaning Tasks</h2>

                <p>View your assigned cleaning tasks below.</p>

                {/* Summary Cards */}
                <div className="dashboard-cards">

                    <div className="dashboard-card">
                        <h3>Total Tasks</h3>
                        <h2>{tasks.length}</h2>
                    </div>

                    <div className="dashboard-card">
                        <h3>Pending Tasks</h3>
                        <h2>
                            {tasks.filter(task =>
                                task.status?.toLowerCase() === 'pending'
                            ).length}
                        </h2>
                    </div>

                </div>

                {/* Cleaning Task Table */}
                <h2>Cleaning Task List</h2>

                <p>Tasks assigned to you by the Admin.</p>

                <div className="staff-table-wrapper">

                    <table className="staff-task-table">

                        <thead>
                            <tr>
                                <th>Task ID</th>
                                <th>Customer</th>
                                <th>Reservation ID</th>
                                <th>Request Date</th>
                                <th>Task Details</th>
                                <th>Current Status</th>
                                <th>Update Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {tasks.length > 0 ? (
                                tasks.map(task => (
                                    <tr 
                                    key={task.cleaning_id}
                                    id={`cleaning-task-${task.cleaning_id}`}
                                    >

                                        <td>{task.cleaning_id}</td>
                                        <td>{task.customer_name}</td>
                                        <td>{task.reservation_id}</td>
                                        <td>{task.request_date
                                        ? new Date(task.request_date).toLocaleDateString('en-GB', {
                                            timeZone: 'Asia/Manila'
                                        })
                                        : 'N/A'
                                        }
                                        </td>
                                        <td>{task.description}</td>

                                        <CleaningTaskStatus
                                            task={task}
                                            staffId={staffId}
                                        />

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="7"
                                        className="staff-no-tasks"
                                    >
                                        No assigned cleaning tasks.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default AssignedCleaningTasks;
