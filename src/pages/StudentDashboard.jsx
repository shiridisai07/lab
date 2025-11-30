import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../Components/Modal';
import appLogo from '../assets/EduTrack.png'; // Import your logo here

function StudentDashboard({ assignments, submitAssignment }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAsn, setSelectedAsn] = useState(null);

  const activeAssignments = assignments.filter(asn => asn.status === 'active');
  const submittedAssignments = assignments.filter(asn => asn.status === 'submitted' || asn.status === 'completed');

  const viewDetails = (assignment) => {
    setSelectedAsn(assignment);
    setIsModalOpen(true);
  };
  
  const handleSubmit = (id) => {
    if(window.confirm('Are you sure you want to submit this assignment?')) {
        submitAssignment(id);
        alert('Assignment submitted!');
    }
  };

  return (
    <>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={selectedAsn?.title}>
          <p><strong>Description:</strong> {selectedAsn?.description}</p>
          <p><strong>Due Date:</strong> {selectedAsn?.dueDate}</p>
          <p><strong>Status:</strong> {selectedAsn?.status.charAt(0).toUpperCase() + selectedAsn?.status.slice(1)}</p>
          {selectedAsn?.grade && <p><strong>Grade:</strong> {selectedAsn?.grade}</p>}
      </Modal>

      <div className="dashboard-body">
        <nav className="navbar">
          <div className="nav-content">
            <Link to="/" className="logo-text-container"> {/* Container for logo and text */}
                <img src={appLogo} alt="Assignment Hub Logo" className="navbar-logo" />
                Assignment Hub
            </Link>
            <Link to="/" className="btn btn-secondary">Logout</Link>
          </div>
        </nav>
        <main className="dashboard-container">
          <header className="dashboard-header">
            <h1>Student Dashboard</h1>
            <p>Welcome back! Here are your assignments.</p>
          </header>

          <div className="card">
            <header className="card-header"><h2>Active Assignments</h2></header>
            <div className="card-body">
              <div className="item-list">
                {activeAssignments.length > 0 ? activeAssignments.map(asn => (
                  <div className="item" key={asn.id}>
                    <div className="item-content">
                      <h3 onClick={() => viewDetails(asn)}>{asn.title}</h3>
                      <p>Due: {asn.dueDate}</p>
                    </div>
                    <button onClick={() => handleSubmit(asn.id)} className="btn btn-primary">Submit</button>
                  </div>
                )) : <p className="text-muted">No active assignments. Great job!</p>}
              </div>
            </div>
          </div>

          <div className="card">
            <header className="card-header"><h2>Completed & Submitted</h2></header>
            <div className="card-body">
              <div className="item-list">
                {submittedAssignments.length > 0 ? submittedAssignments.map(asn => (
                  <div className="item" key={asn.id}>
                    <div className="item-content">
                      <h3 onClick={() => viewDetails(asn)}>{asn.title}</h3>
                      <p>Status: {asn.status.charAt(0).toUpperCase() + asn.status.slice(1)}</p>
                    </div>
                    {asn.status === 'completed' && <div className="item-grade">{asn.grade || 'N/A'}</div>}
                    {asn.status === 'submitted' && <div className="item-status">Pending Review</div>}
                  </div>
                )) : <p className="text-muted">No submitted assignments yet.</p>}
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
export default StudentDashboard;