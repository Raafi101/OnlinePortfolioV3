import { Outlet } from 'react-router-dom';
import NavBar from './NavBar';
import Footer from './Footer';

export default function SiteLayout() {
  return (
    <div className='site-shell'>
      <NavBar />
      <main className='site-main'>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
