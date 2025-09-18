import React from 'react';

function getAvatarUrl(username) {
  const safe = encodeURIComponent(username || 'user');
  // Updated to DiceBear v7 API to avoid outdated endpoint warning
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${safe}`;
}

export default function UserCard({ user }) {
  const { name, username, email, phone, website, address = {}, company = {} } = user || {};
  const { street, suite, city, zipcode } = address;

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={getAvatarUrl(username)}
        alt={`${name}'s avatar`}
        className="card-img-top p-3"
        style={{ height: 220, objectFit: 'contain' }}
      />
      <div className="card-body">
        <h5 className="card-title mb-2">{name}</h5>
        <p className="card-text mb-1"><strong>Username:</strong> {username}</p>
        <p className="card-text mb-1"><strong>Email:</strong> {email}</p>
        <p className="card-text mb-1"><strong>Phone:</strong> {phone}</p>
        <p className="card-text mb-1"><strong>Website:</strong> <a href={`http://${website}`} target="_blank" rel="noreferrer">{website}</a></p>
        <p className="card-text mb-1"><strong>Address:</strong> {street}, {suite}, {city} - {zipcode}</p>
        <p className="card-text"><strong>Company:</strong> {company.name}</p>
      </div>
    </div>
  );
}


