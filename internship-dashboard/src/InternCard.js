import React from 'react';

function InternCard({ profile }) {
    return (
        <div className="intern-card">
            <h2>MERN Stack Internship</h2>
            <hr />
            <p><strong>Company:</strong> Allied Software Engineers</p>
            <p><strong>Intern Name:</strong> {profile.name}</p>
            <p><strong>Domain:</strong> {profile.domain}</p>
            <p><strong>Supervisor:</strong> {profile.supervisor}</p>
            <p><strong>Batch:</strong> {profile.batch}</p>
            <button className="details-btn">View Details</button>
        </div>
    );
}

export default InternCard;