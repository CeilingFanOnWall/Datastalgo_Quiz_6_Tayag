import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { listServices } from '../redux/actions/serviceActions';
import ServiceCard from '../components/ServiceCard';
import Rating from '../components/Rating';

const HomeScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const serviceList = useSelector((state) => state.serviceList);
  const { loading, error, services } = serviceList;

  useEffect(() => {
    dispatch(listServices());
  }, [dispatch]);

  return (
    <div>
      <h1 className="mb-4">Available Services</h1>
      {loading && <div className="alert alert-info">Loading services...</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row">
        {!loading && services?.length === 0 && (
          <div className="col-12">
            <div className="alert alert-secondary">No services are available yet.</div>
          </div>
        )}
        {services?.map((service) => (
          <div className="col-md-4" key={service.id}>
            <ServiceCard
              service={service}
              onClick={() => navigate(`/service/${service.id}`)}
              customRating={<Rating value={Number(service.rating)} text={Number(service.rating).toFixed(1)} />}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeScreen;
