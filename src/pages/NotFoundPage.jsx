import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className='section'>
      <div className='container center-block'>
        <p className='eyebrow'>404</p>
        <h1 className='hero-title'>Page not found</h1>
        <p className='hero-subtitle'>This route does not exist in OnlinePortfolioV3.</p>
        <Link to='/' className='btn btn-primary'>
          Back to Home
        </Link>
      </div>
    </section>
  );
}
