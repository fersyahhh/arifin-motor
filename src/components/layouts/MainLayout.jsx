import { Outlet } from 'react-router-dom';
import Header from '../fragments/Header';
import Footer from '../fragments/Footer';

function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
