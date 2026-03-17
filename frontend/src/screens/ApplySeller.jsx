import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { submitSellerApplication } from '../redux/actions/applicationActions';
import { APPLICATION_SUBMIT_RESET } from '../redux/constants/applicationConstants';

const ApplySeller = () => {
  const dispatch = useDispatch();
  const applicationSubmit = useSelector((state) => state.applicationSubmit);
  const userLogin = useSelector((state) => state.userLogin);

  const { loading, error, success } = applicationSubmit;
  const { userInfo } = userLogin;

  useEffect(() => {
    return () => {
      dispatch({ type: APPLICATION_SUBMIT_RESET });
    };
  }, [dispatch]);

  const currentUser = userInfo?.user;

  const submitHandler = (event) => {
    event.preventDefault();
    dispatch(submitSellerApplication());
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <h1 className="h3 mb-3">Apply as Seller</h1>
            <p className="text-muted">
              Submit your application to start offering arborist services on the platform. Admin approval is required before your account is upgraded to seller.
            </p>
            {currentUser?.role === 'Seller' && (
              <div className="alert alert-success mb-3">Your account is already approved as a seller.</div>
            )}
            {success && (
              <div className="alert alert-success mb-3">
                Your seller application has been submitted successfully.
              </div>
            )}
            {error && <div className="alert alert-danger mb-3">{error}</div>}

            <div className="bg-light rounded p-3 mb-4">
              <h2 className="h5">Application Summary</h2>
              <ul className="mb-0">
                <li>Name: {currentUser?.first_name} {currentUser?.last_name}</li>
                <li>Email: {currentUser?.email}</li>
                <li>Current Role: {currentUser?.role}</li>
              </ul>
            </div>

            <form onSubmit={submitHandler}>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading || currentUser?.role === 'Seller'}
              >
                {loading ? 'Submitting...' : 'Submit Seller Application'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplySeller;
