import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  approveApplication,
  declineApplication,
  listApplications,
} from '../redux/actions/applicationActions';
import { deleteUserByAdmin, listUsers, updateUserByAdmin } from '../redux/actions/userActions';
import {
  APPLICATION_APPROVE_RESET,
  APPLICATION_DECLINE_RESET,
} from '../redux/constants/applicationConstants';
import {
  USER_DELETE_RESET,
  USER_UPDATE_RESET,
} from '../redux/constants/userConstants';

const UserScreen = () => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('users');
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [merchantId, setMerchantId] = useState('');
  const [declineReason, setDeclineReason] = useState('');
  const [modalMode, setModalMode] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [userForm, setUserForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
  });

  const userList = useSelector((state) => state.userList);
  const userUpdate = useSelector((state) => state.userUpdate);
  const userDelete = useSelector((state) => state.userDelete);
  const applicationList = useSelector((state) => state.applicationList);
  const applicationApprove = useSelector((state) => state.applicationApprove);
  const applicationDecline = useSelector((state) => state.applicationDecline);

  const { loading, error, users } = userList;
  const { loading: loadingUpdateUser, error: errorUpdateUser, success: successUpdateUser } = userUpdate;
  const { loading: loadingDeleteUser, error: errorDeleteUser, success: successDeleteUser } = userDelete;
  const { loading: loadingApplications, error: errorApplications, applications } = applicationList;
  const { loading: loadingApprove, error: errorApprove, success: successApprove } = applicationApprove;
  const { loading: loadingDecline, error: errorDecline, success: successDecline } = applicationDecline;

  useEffect(() => {
    dispatch(listUsers());
    dispatch(listApplications());
  }, [dispatch]);

  useEffect(() => {
    if (successApprove || successDecline) {
      dispatch(listUsers());
      dispatch(listApplications());
      dispatch({ type: APPLICATION_APPROVE_RESET });
      dispatch({ type: APPLICATION_DECLINE_RESET });
      setSelectedApplication(null);
      setMerchantId('');
      setDeclineReason('');
      setModalMode('');
    }
  }, [dispatch, successApprove, successDecline]);

  useEffect(() => {
    if (successUpdateUser || successDeleteUser) {
      dispatch(listUsers());
      dispatch({ type: USER_UPDATE_RESET });
      dispatch({ type: USER_DELETE_RESET });
      setSelectedUser(null);
      setUserForm({ first_name: '', last_name: '', email: '' });
      setModalMode('');
    }
  }, [dispatch, successDeleteUser, successUpdateUser]);

  const openApproveModal = (application) => {
    setSelectedApplication(application);
    setMerchantId(application.user?.merchant_id || '');
    setDeclineReason('');
    setModalMode('approve');
  };

  const openDeclineModal = (application) => {
    setSelectedApplication(application);
    setDeclineReason(application.decline_reason || '');
    setMerchantId('');
    setModalMode('decline');
  };

  const closeModal = () => {
    setSelectedApplication(null);
    setSelectedUser(null);
    setMerchantId('');
    setDeclineReason('');
    setUserForm({ first_name: '', last_name: '', email: '' });
    setModalMode('');
    dispatch({ type: APPLICATION_APPROVE_RESET });
    dispatch({ type: APPLICATION_DECLINE_RESET });
    dispatch({ type: USER_UPDATE_RESET });
    dispatch({ type: USER_DELETE_RESET });
  };

  const approveHandler = () => {
    if (selectedApplication && merchantId.trim()) {
      dispatch(approveApplication(selectedApplication.id, merchantId.trim()));
    }
  };

  const declineHandler = () => {
    if (selectedApplication && declineReason.trim()) {
      dispatch(declineApplication(selectedApplication.id, declineReason.trim()));
    }
  };

  const openEditUserModal = (user) => {
    setSelectedUser(user);
    setSelectedApplication(null);
    setUserForm({
      first_name: user.first_name || '',
      last_name: user.last_name || '',
      email: user.email || '',
    });
    setModalMode('editUser');
  };

  const handleUserFormChange = (event) => {
    setUserForm({
      ...userForm,
      [event.target.name]: event.target.value,
    });
  };

  const updateUserHandler = () => {
    if (!selectedUser) {
      return;
    }

    dispatch(
      updateUserByAdmin(selectedUser.id, {
        first_name: userForm.first_name,
        last_name: userForm.last_name,
        email: userForm.email,
      })
    );
  };

  const deleteUserHandler = (userId) => {
    const shouldDelete = window.confirm('Are you sure you want to delete this user?');
    if (!shouldDelete) {
      return;
    }

    dispatch(deleteUserByAdmin(userId));
  };

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h1 className="h3 mb-1">Users Management</h1>
            <p className="text-muted mb-0">Admin-only list of registered users.</p>
          </div>
        </div>
        <ul className="nav nav-tabs mb-4">
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link ${activeTab === 'users' ? 'active' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              Users
            </button>
          </li>
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link ${activeTab === 'applications' ? 'active' : ''}`}
              onClick={() => setActiveTab('applications')}
            >
              Seller Applications
            </button>
          </li>
        </ul>

        {activeTab === 'users' && (
          <>
            {loading && <div className="alert alert-info">Loading users...</div>}
            {error && <div className="alert alert-danger">{error}</div>}
            {errorDeleteUser && <div className="alert alert-danger">{errorDeleteUser}</div>}
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead>
                  <tr>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {!loading && users?.length === 0 && (
                    <tr>
                      <td colSpan="5" className="text-center text-muted py-4">No users found.</td>
                    </tr>
                  )}
                  {users?.map((user) => (
                    <tr key={user.id}>
                      <td>{user.first_name}</td>
                      <td>{user.last_name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td>
                        <div className="d-flex gap-2">
                          <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => openEditUserModal(user)}>
                            Edit
                          </button>
                          <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteUserHandler(user.id)} disabled={loadingDeleteUser}>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'applications' && (
          <>
            {loadingApplications && <div className="alert alert-info">Loading seller applications...</div>}
            {errorApplications && <div className="alert alert-danger">{errorApplications}</div>}
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead>
                  <tr>
                    <th>Applicant</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Submitted</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {!loadingApplications && applications?.length === 0 && (
                    <tr>
                      <td colSpan="5" className="text-center text-muted py-4">No seller applications found.</td>
                    </tr>
                  )}
                  {applications?.map((application) => (
                    <tr key={application.id}>
                      <td>{application.user?.first_name} {application.user?.last_name}</td>
                      <td>{application.user?.email}</td>
                      <td>{application.status}</td>
                      <td>{new Date(application.created_at).toLocaleString()}</td>
                      <td>
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-sm btn-success"
                            onClick={() => openApproveModal(application)}
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => openDeclineModal(application)}
                          >
                            Decline
                          </button>
                        </div>
                        {application.status === 'Declined' && application.decline_reason && (
                          <div className="small text-muted mt-2">Reason: {application.decline_reason}</div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {modalMode && selectedApplication && (
        <div className="modal d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {modalMode === 'approve' ? 'Approve Seller Application' : 'Decline Seller Application'}
                </h5>
                <button type="button" className="btn-close" aria-label="Close" onClick={closeModal}></button>
              </div>
              <div className="modal-body">
                <p className="mb-3">
                  Applicant: {selectedApplication.user?.first_name} {selectedApplication.user?.last_name}
                </p>
                {modalMode === 'approve' ? (
                  <>
                    {errorApprove && <div className="alert alert-danger">{errorApprove}</div>}
                    <label className="form-label" htmlFor="merchantId">Merchant ID</label>
                    <input
                      id="merchantId"
                      type="text"
                      className="form-control"
                      value={merchantId}
                      onChange={(event) => setMerchantId(event.target.value)}
                      placeholder="Enter merchant ID"
                    />
                  </>
                ) : (
                  <>
                    {errorDecline && <div className="alert alert-danger">{errorDecline}</div>}
                    <label className="form-label" htmlFor="declineReason">Decline Reason</label>
                    <textarea
                      id="declineReason"
                      className="form-control"
                      rows="4"
                      value={declineReason}
                      onChange={(event) => setDeclineReason(event.target.value)}
                      placeholder="Provide a clear reason for declining"
                    />
                  </>
                )}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                {modalMode === 'approve' ? (
                  <button type="button" className="btn btn-success" onClick={approveHandler} disabled={loadingApprove}>
                    {loadingApprove ? 'Approving...' : 'Approve'}
                  </button>
                ) : (
                  <button type="button" className="btn btn-danger" onClick={declineHandler} disabled={loadingDecline}>
                    {loadingDecline ? 'Declining...' : 'Decline'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {modalMode === 'editUser' && selectedUser && (
        <div className="modal d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit User</h5>
                <button type="button" className="btn-close" aria-label="Close" onClick={closeModal}></button>
              </div>
              <div className="modal-body">
                {errorUpdateUser && <div className="alert alert-danger">{errorUpdateUser}</div>}
                <div className="mb-3">
                  <label className="form-label" htmlFor="editFirstName">First Name</label>
                  <input
                    id="editFirstName"
                    name="first_name"
                    type="text"
                    className="form-control"
                    value={userForm.first_name}
                    onChange={handleUserFormChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="editLastName">Last Name</label>
                  <input
                    id="editLastName"
                    name="last_name"
                    type="text"
                    className="form-control"
                    value={userForm.last_name}
                    onChange={handleUserFormChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="editEmail">Email</label>
                  <input
                    id="editEmail"
                    name="email"
                    type="email"
                    className="form-control"
                    value={userForm.email}
                    onChange={handleUserFormChange}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="button" className="btn btn-primary" onClick={updateUserHandler} disabled={loadingUpdateUser}>
                  {loadingUpdateUser ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserScreen;
