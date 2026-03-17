import React from 'react';


const ServiceCard = ({ service, onClick, customRating }) => {
  return (
    <div className="card mb-4 shadow-sm" style={{ cursor: 'pointer' }} onClick={onClick}>
      <img src={service.sample_image || 'https://placehold.co/600x400?text=Service+Image'} className="card-img-top" alt={service.service_name} style={{ height: '200px', objectFit: 'cover' }} />
      <div className="card-body">
        <h5 className="card-title">{service.service_name}</h5>
        <p className="card-text">{service.description}</p>
        <div className="d-flex justify-content-between align-items-center">
          {customRating}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
