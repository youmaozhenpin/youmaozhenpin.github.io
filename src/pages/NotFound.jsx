import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="nf-page">
      <div className="container nf-inner">
        <span className="eyebrow">404</span>
        <h1>This page has moved or never existed</h1>
        <p>
          The link may be outdated. Try the product list, or send us your project
          and we&apos;ll point you to the right model.
        </p>
        <div className="nf-actions">
          <Link to="/" className="btn btn-primary">Back to Home</Link>
          <Link to="/products" className="btn btn-outline">Browse Products</Link>
        </div>
      </div>
    </div>
  );
}