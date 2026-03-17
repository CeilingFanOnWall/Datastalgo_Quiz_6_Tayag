import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Rating from '../components/Rating';
import {
  createService,
  deleteService,
  listSellerServices,
  updateService,
} from '../redux/actions/serviceActions';
import {
  SERVICE_CREATE_RESET,
  SERVICE_DELETE_RESET,
  SERVICE_UPDATE_RESET,
} from '../redux/constants/serviceConstants';

const SellerDashboard = () => {
  const [editingServiceId, setEditingServiceId] = useState(null);
  const [form, setForm] = useState({
    service_name: '',
    description: '',
    price: '',
    duration_of_service: '',
    rating: '0',
  });
  const [imageFile, setImageFile] = useState(null);
  const [feedback, setFeedback] = useState('');

  const dispatch = useDispatch();
  const sellerServiceList = useSelector((state) => state.sellerServiceList);
  const serviceCreate = useSelector((state) => state.serviceCreate);
  const serviceUpdate = useSelector((state) => state.serviceUpdate);
  const serviceDeleteState = useSelector((state) => state.serviceDelete);

  const { loading, error, services } = sellerServiceList;
  const { loading: loadingCreate, error: errorCreate, success: successCreate } = serviceCreate;
  const { loading: loadingUpdate, error: errorUpdate, success: successUpdate } = serviceUpdate;
  const { loading: loadingDelete, error: errorDelete, success: successDelete } = serviceDeleteState;

  useEffect(() => {
    dispatch(listSellerServices());
  }, [dispatch]);

  useEffect(() => {
    if (successCreate || successUpdate || successDelete) {
      dispatch(listSellerServices());
      dispatch({ type: SERVICE_CREATE_RESET });
      dispatch({ type: SERVICE_UPDATE_RESET });
      dispatch({ type: SERVICE_DELETE_RESET });
      setEditingServiceId(null);
      setForm({
        service_name: '',
        description: '',
        price: '',
        duration_of_service: '',
        rating: '0',
      });
      setImageFile(null);
      setFeedback(successDelete ? 'Service deleted successfully.' : 'Service saved successfully.');
    }
  }, [dispatch, successCreate, successDelete, successUpdate]);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFeedback('');

    const formData = new FormData();
    formData.append('service_name', form.service_name);
    formData.append('description', form.description);
    formData.append('price', form.price);
    formData.append('duration_of_service', form.duration_of_service);
    formData.append('rating', form.rating || '0');
    if (imageFile) {
      formData.append('sample_image', imageFile);
    }

    if (editingServiceId) {
      dispatch(updateService(editingServiceId, formData));
      return;
    }

    dispatch(createService(formData));
  };

  const editHandler = (service) => {
    setEditingServiceId(service.id);
    setForm({
      service_name: service.service_name,
      description: service.description,
      price: service.price,
      duration_of_service: service.duration_of_service,
      rating: service.rating,
    });
    setImageFile(null);
    setFeedback('Editing selected service. Upload a new image only if you want to replace the current one.');
  };

  const deleteHandler = (serviceId) => {
    setFeedback('');
    dispatch(deleteService(serviceId));
  };

  const resetForm = () => {
    setEditingServiceId(null);
    setForm({
      service_name: '',
      description: '',
      price: '',
      duration_of_service: '',
      rating: '0',
    });
    setImageFile(null);
    setFeedback('');
    dispatch({ type: SERVICE_CREATE_RESET });
    dispatch({ type: SERVICE_UPDATE_RESET });
  };

  return (
    <div className="row g-4">
      <div className="col-lg-5">
        <div className="card shadow-sm border-0">
          <div className="card-body">
            <h1 className="h3 mb-3">Seller Dashboard</h1>
            <p className="text-muted">Add new arborist services or update the ones you already offer.</p>
            {feedback && <div className="alert alert-success">{feedback}</div>}
            {errorCreate && <div className="alert alert-danger">{errorCreate}</div>}
            {errorUpdate && <div className="alert alert-danger">{errorUpdate}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Service Name</label>
                <input type="text" name="service_name" className="form-control" value={form.service_name} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea name="description" className="form-control" rows="4" value={form.description} onChange={handleChange} required />
              </div>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Price</label>
                  <input type="number" min="0" step="0.01" name="price" className="form-control" value={form.price} onChange={handleChange} required />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Duration of Service</label>
                  <input type="text" name="duration_of_service" className="form-control" value={form.duration_of_service} onChange={handleChange} required />
                </div>
              </div>
              <div className="row g-3 mt-1">
                <div className="col-md-6">
                  <label className="form-label">Rating</label>
                  <input type="number" min="0" max="5" step="0.1" name="rating" className="form-control" value={form.rating} onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Sample Image</label>
                  <input type="file" accept="image/*" className="form-control" onChange={(event) => setImageFile(event.target.files?.[0] || null)} />
                </div>
              </div>
              <div className="d-flex gap-2 mt-4">
                <button type="submit" className="btn btn-primary" disabled={loadingCreate || loadingUpdate}>
                  {editingServiceId ? (loadingUpdate ? 'Updating...' : 'Update Service') : (loadingCreate ? 'Saving...' : 'Add Service')}
                </button>
                {editingServiceId && (
                  <button type="button" className="btn btn-outline-secondary" onClick={resetForm}>
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="col-lg-7">
        <div className="card shadow-sm border-0 h-100">
          <div className="card-body">
            <h2 className="h4 mb-3">Your Services</h2>
            {loading && <div className="alert alert-info">Loading your services...</div>}
            {error && <div className="alert alert-danger">{error}</div>}
            {errorDelete && <div className="alert alert-danger">{errorDelete}</div>}
            <div className="table-responsive">
              <table className="table table-striped align-middle mb-0">
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>Price</th>
                    <th>Duration</th>
                    <th>Rating</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {!loading && services?.length === 0 && (
                    <tr>
                      <td colSpan="5" className="text-center text-muted py-4">No services created yet.</td>
                    </tr>
                  )}
                  {services?.map((service) => (
                    <tr key={service.id}>
                      <td>{service.service_name}</td>
                      <td>${service.price}</td>
                      <td>{service.duration_of_service}</td>
                      <td>
                        <Rating value={Number(service.rating)} text={Number(service.rating).toFixed(1)} />
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => editHandler(service)}>
                            Edit
                          </button>
                          <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteHandler(service.id)} disabled={loadingDelete}>
                            Delete
                          </button>
                        </div>
                      </td>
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

export default SellerDashboard;
