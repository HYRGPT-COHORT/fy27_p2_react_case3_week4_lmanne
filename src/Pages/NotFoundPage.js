import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="container text-center py-5">
      <h1 className="display-1 text-danger">404</h1>
      <h2>Page Not Found</h2>
      <Link className="btn btn-danger mt-3" to="/">
        Go Home
      </Link>
    </div>
  );
}

export default NotFoundPage;