import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { FirebaseProvider } from './contexts/FirebaseContext';
import { RouterProvider, useRouter } from './lib/router';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceAreasPage } from './pages/ServiceAreasPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { RequestServicePage } from './pages/RequestServicePage';
import { FaqsPage } from './pages/FaqsPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { OwnerPortalPage } from './pages/OwnerPortalPage';

function RouteView() {
  const { path } = useRouter();

  const serviceDetailMatch = path.match(/^\/services\/([^/]+)\/$/);
  const areaDetailMatch = path.match(/^\/service-areas\/([^/]+)\/$/);

  let page = <HomePage />;
  let snapCanvas = false;

  if (path === '/') {
    page = <HomePage />;
    snapCanvas = true;
  } else if (path === '/services/') {
    page = <ServicesPage />;
  } else if (serviceDetailMatch) {
    page = <ServicesPage slug={serviceDetailMatch[1]} />;
  } else if (path === '/service-areas/') {
    page = <ServiceAreasPage />;
  } else if (areaDetailMatch) {
    page = <ServiceAreasPage citySlug={areaDetailMatch[1]} />;
  } else if (path === '/about-us/') {
    page = <AboutPage />;
  } else if (path === '/contact-us/') {
    page = <ContactPage />;
  } else if (path === '/request-service/') {
    page = <RequestServicePage />;
  } else if (path === '/faqs/') {
    page = <FaqsPage />;
  } else if (path === '/privacy-policy/') {
    page = <PrivacyPolicyPage />;
  } else if (path === '/owner/') {
    page = <OwnerPortalPage />;
  }

  return <Layout snapCanvas={snapCanvas}>{page}</Layout>;
}

export default function App() {
  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <RouterProvider>
          <RouteView />
        </RouterProvider>
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
