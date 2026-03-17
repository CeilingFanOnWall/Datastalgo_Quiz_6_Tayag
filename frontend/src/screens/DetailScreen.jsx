
import { useParams, useNavigate } from 'react-router-dom';
import mockServices from '../data/mockServices';
import Rating from '../components/Rating';

const DetailScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = mockServices.find((s) => s.id === Number(id));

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
        <img src={service.sample_image} alt={service.service_name} className="img-fluid rounded mb-3" />
      </div>
      <div className="col-md-6">
        <h2>{service.service_name}</h2>
        <p className="lead">{service.description}</p>
        <div className="mb-2">
          <Rating value={service.rating} text={service.rating.toFixed(1)} />
        </div>
        <ul className="list-group mb-3">
          <li className="list-group-item"><strong>Price:</strong> ${service.price}</li>
          <li className="list-group-item"><strong>Duration:</strong> {service.duration_of_service}</li>
          <li className="list-group-item"><strong>Expert:</strong> {service.name_of_the_expert}</li>
        </ul>
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>Go Back</button>
      </div>
    </div>
  );
};

export default DetailScreen;
