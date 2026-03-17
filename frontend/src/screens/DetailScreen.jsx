
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';

import { createOrder } from '../redux/actions/orderActions';
import { getServiceDetails } from '../redux/actions/serviceActions';
import { ORDER_CREATE_RESET } from '../redux/constants/orderConstants';
import Rating from '../components/Rating';

const DetailScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [transactionId, setTransactionId] = useState('');
  const [formError, setFormError] = useState('');

  const serviceDetails = useSelector((state) => state.serviceDetails);
  const orderCreate = useSelector((state) => state.orderCreate);
  const userLogin = useSelector((state) => state.userLogin);

  const { loading, error, service } = serviceDetails;
  const { loading: loadingOrder, error: errorOrder, success: successOrder } = orderCreate;
  const { userInfo } = userLogin;

  const currentUser = userInfo?.user;

  useEffect(() => {
    dispatch(getServiceDetails(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (successOrder) {
      setTransactionId('');
      setFormError('');
    }

    return () => {
      dispatch({ type: ORDER_CREATE_RESET });
    };
  }, [dispatch, successOrder]);

  const availServiceHandler = (event) => {
    event.preventDefault();

    if (!userInfo) {
      navigate('/login', { state: { from: { pathname: `/service/${id}` } } });
      return;
    }

    if (!transactionId.trim()) {
      setFormError('PayPal transaction ID is required.');
      return;
    }

    setFormError('');
    dispatch(createOrder(service.id, transactionId.trim()));
  };

  if (loading) {
    return <div className="alert alert-info">Loading service details...</div>;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  if (!service) {
    return (
      <div>
        <h2>Service not found</h2>
        <button className="btn btn-secondary mt-3" onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="row">
      <div className="col-md-6">
        <img src={service.sample_image || 'https://placehold.co/800x500?text=Service+Image'} alt={service.service_name} className="img-fluid rounded mb-3" />
      </div>
      <div className="col-md-6">
        <h2>{service.service_name}</h2>
        <p className="lead">{service.description}</p>
        <div className="mb-2">
          <Rating value={Number(service.rating)} text={Number(service.rating).toFixed(1)} />
        </div>
        <ul className="list-group mb-3">
          <li className="list-group-item"><strong>Price:</strong> ${service.price}</li>
          <li className="list-group-item"><strong>Duration:</strong> {service.duration_of_service}</li>
          <li className="list-group-item"><strong>Expert:</strong> {service.name_of_the_expert}</li>
        </ul>
        {successOrder && <div className="alert alert-success">Order created successfully.</div>}
        {errorOrder && <div className="alert alert-danger">{errorOrder}</div>}
        {formError && <div className="alert alert-danger">{formError}</div>}

        <div className="card border-0 bg-light mb-3">
          <div className="card-body">
            <h3 className="h5 mb-3">Avail This Service</h3>
            <p className="text-muted small mb-3">
              Temporary checkout placeholder until PayPal is integrated. Enter the PayPal transaction ID after payment.
            </p>
            {currentUser?.id === service.seller && (
              <div className="alert alert-warning mb-0">You cannot purchase your own service.</div>
            )}
            {currentUser?.id !== service.seller && (
              <form onSubmit={availServiceHandler}>
                <div className="mb-3">
                  <label className="form-label" htmlFor="transactionId">PayPal Transaction ID</label>
                  <input
                    id="transactionId"
                    type="text"
                    className="form-control"
                    value={transactionId}
                    onChange={(event) => setTransactionId(event.target.value)}
                    placeholder="Enter the PayPal transaction ID"
                  />
                </div>
                <button type="submit" className="btn btn-primary" disabled={loadingOrder}>
                  {loadingOrder ? 'Processing...' : 'Avail Service'}
                </button>
              </form>
            )}
          </div>
        </div>

        <button className="btn btn-secondary" onClick={() => navigate(-1)}>Go Back</button>
      </div>
    </div>
  );
};

export default DetailScreen;
