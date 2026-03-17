import React from 'react';
import { useNavigate } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import mockServices from '../data/mockServices';
import Rating from '../components/Rating';

const HomeScreen = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h1 className="mb-4">Available Services</h1>
      <div className="row">
        {mockServices.map((service) => (
          <div className="col-md-4" key={service.id}>
            <ServiceCard
              service={service}
              onClick={() => navigate(`/service/${service.id}`)}
              customRating={<Rating value={service.rating} text={service.rating.toFixed(1)} />} 
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeScreen;
