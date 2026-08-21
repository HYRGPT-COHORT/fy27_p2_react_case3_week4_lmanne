import { Link } from 'react-router-dom';

function HomePage() {
  const features = [
    { icon: '🔎', title: 'Browse Products', path: '/products' },
    { icon: '🛒', title: 'Manage Cart', path: '/cart' },
    { icon: '📦', title: 'View Orders', path: '/orders' }
  ];

  return (
    <div>
      <section
        className="bg-danger-subtle d-flex align-items-center"
        style={{ minHeight: 'calc(100vh - 68px)' }}
      >
        <div className="container text-center">
          <h1 className="display-4 fw-bold">Welcome to PinkCart</h1>
          <p className="lead">A simple and friendly online shopping application.</p>
          <Link className="btn btn-danger btn-lg" to="/products">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="container py-5">
        <div className="row">
          {features.map(({ icon, title, path }) => (
            <div className="col-md-4 mb-3" key={title}>
              <Link to={path} className="text-decoration-none text-dark">
                <div className="card text-center h-100 shadow-sm border-danger-subtle p-4">
                  <div className="display-4">{icon}</div>
                  <h4>{title}</h4>
                  <p className="text-secondary mb-0">
                    Easy to use and connected to the shopping API.
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;