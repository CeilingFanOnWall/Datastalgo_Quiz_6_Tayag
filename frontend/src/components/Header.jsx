import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import { logout } from '../redux/actions/userActions';

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const currentUser = userInfo?.user;

  const logoutHandler = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <Link className="navbar-brand" to="/">Tree Service Site</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              {currentUser ? (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/profile">{currentUser.first_name || currentUser.username}</Link>
                  </li>
                  {currentUser.role === 'User' && (
                    <li className="nav-item">
                      <Link className="nav-link" to="/apply-seller">Apply Seller</Link>
                    </li>
                  )}
                  {currentUser.role === 'Seller' && (
                    <li className="nav-item">
                      <Link className="nav-link" to="/seller/dashboard">Seller Dashboard</Link>
                    </li>
                  )}
                  {currentUser.role === 'Admin' && (
                    <li className="nav-item">
                      <Link className="nav-link" to="/admin/users">Users</Link>
                    </li>
                  )}
                  <li className="nav-item">
                    <button type="button" className="btn btn-link nav-link" onClick={logoutHandler}>
                      Sign Out
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/login">Sign In</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/register">Sign Up</Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
