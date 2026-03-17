import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getOrderHistory } from '../redux/actions/orderActions';
import { getUserProfile } from '../redux/actions/userActions';

const UserProfile = () => {
  const dispatch = useDispatch();

  const userLogin = useSelector((state) => state.userLogin);
  const userDetails = useSelector((state) => state.userDetails);
  const orderHistory = useSelector((state) => state.orderHistory);

  const { userInfo } = userLogin;
  const { loading, error, user } = userDetails;
  const { loading: loadingOrders, error: errorOrders, orders } = orderHistory;

  useEffect(() => {
    if (userInfo) {
      dispatch(getUserProfile());
      dispatch(getOrderHistory());
    }
  }, [dispatch, userInfo]);

  const profile = user || userInfo?.user;

  return (
    <div className="row g-4">
      <div className="col-lg-5">
        <div className="card shadow-sm border-0 h-100">
          <div className="card-body">
            <h1 className="h3 mb-4">User Profile</h1>
            {loading && <div className="alert alert-info">Loading profile...</div>}
            {error && <div className="alert alert-danger">{error}</div>}
            {profile && (
              <dl className="row mb-0">
                <dt className="col-sm-5">Name</dt>
                <dd className="col-sm-7">{profile.first_name} {profile.last_name}</dd>
                <dt className="col-sm-5">Email</dt>
                <dd className="col-sm-7">{profile.email}</dd>
                <dt className="col-sm-5">Username</dt>
                <dd className="col-sm-7">{profile.username}</dd>
                <dt className="col-sm-5">Phone</dt>
                <dd className="col-sm-7">{profile.phone_number || 'Not provided'}</dd>
                <dt className="col-sm-5">Location</dt>
                <dd className="col-sm-7">{profile.location || 'Not provided'}</dd>
                <dt className="col-sm-5">Gender</dt>
                <dd className="col-sm-7">{profile.gender || 'Not provided'}</dd>
                <dt className="col-sm-5">Role</dt>
                <dd className="col-sm-7">{profile.role}</dd>
              </dl>
            )}
          </div>
        </div>
      </div>
      <div className="col-lg-7">
        <div className="card shadow-sm border-0 h-100">
          <div className="card-body">
            <h2 className="h4 mb-3">Order History</h2>
            {loadingOrders && <div className="alert alert-info">Loading orders...</div>}
            {errorOrders && <div className="alert alert-danger">{errorOrders}</div>}
            <div className="table-responsive">
              <table className="table table-striped align-middle mb-0">
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>Transaction ID</th>
                    <th>Price</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {!loadingOrders && orders?.length === 0 && (
                    <tr>
                      <td colSpan="4" className="text-center text-muted py-4">
                        No orders found.
                      </td>
                    </tr>
                  )}
                  {orders?.map((order) => (
                    <tr key={order.id}>
                      <td>{order.service_name}</td>
                      <td>{order.paypal_transaction_id}</td>
                      <td>${order.price_paid}</td>
                      <td>{new Date(order.date_purchased).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
