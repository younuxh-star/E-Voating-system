import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminService } from '../services/api';
import '../styles/Admin.css';

const Admin = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [candidateForm, setCandidateForm] = useState({
    name: '',
    party: '',
    position: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.role !== 'admin') {
      navigate('/voting');
    }

    const fetchStats = async () => {
      try {
        const response = await adminService.getStats();
        setStats(response.data);
      } catch (err) {
        setError('Failed to load stats');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [navigate]);

  const handleAddCandidate = async (e) => {
    e.preventDefault();
    try {
      await adminService.addCandidate(candidateForm);
      setCandidateForm({ name: '', party: '', position: '' });
      const response = await adminService.getStats();
      setStats(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add candidate');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) return <div className="loading">Loading admin panel...</div>;

  return (
    <div className="admin-container">
      <header className="admin-header">
        <h1>Admin Dashboard</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>

      {error && <div className="error-message">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-number">{stats?.totalUsers}</p>
        </div>
        <div className="stat-card">
          <h3>Total Voters</h3>
          <p className="stat-number">{stats?.totalVoters}</p>
        </div>
        <div className="stat-card">
          <h3>Voting Percentage</h3>
          <p className="stat-number">{stats?.votingPercentage}%</p>
        </div>
        <div className="stat-card">
          <h3>Total Votes</h3>
          <p className="stat-number">{stats?.totalVotes}</p>
        </div>
      </div>

      <div className="admin-section">
        <h2>Add New Candidate</h2>
        <form onSubmit={handleAddCandidate} className="candidate-form">
          <input
            type="text"
            placeholder="Candidate Name"
            value={candidateForm.name}
            onChange={(e) => setCandidateForm({ ...candidateForm, name: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Party Name"
            value={candidateForm.party}
            onChange={(e) => setCandidateForm({ ...candidateForm, party: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Position"
            value={candidateForm.position}
            onChange={(e) => setCandidateForm({ ...candidateForm, position: e.target.value })}
            required
          />
          <button type="submit">Add Candidate</button>
        </form>
      </div>
    </div>
  );
};

export default Admin;
