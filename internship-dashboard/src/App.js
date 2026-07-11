import React, { useState, useEffect } from 'react';
import InternCard from './InternCard';
import './App.css';

function App() {
  const [internInfo, setInternInfo] = useState(null);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    // Fetch data from your backend
    fetch('http://localhost:5000/api/intern')
      .then(response => response.json())
      .then(data => setInternInfo(data))
      .catch(err => console.error("Error loading intern data:", err));

    fetch('http://localhost:5000/api/tasks')
      .then(response => response.json())
      .then(data => setTasks(data.tasks))
      .catch(err => console.error("Error loading tasks:", err));
  }, []);

  return (
    <div className="dashboard-container">
      <h1>Allied Software Engineers Dashboard</h1>
      
      {/* Show the card when backend data arrives */}
      {internInfo ? (
        <InternCard profile={internInfo} />
      ) : (
        <p>Loading intern information...</p>
      )}

      {/* Show tasks list */}
      <div className="tasks-section">
        <h3>Assigned Internship Tasks</h3>
        <ul>
          {tasks.map((task, index) => (
            <li key={index} className="task-item">{task}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
