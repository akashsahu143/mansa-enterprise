import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { CatalogProvider } from './context/CatalogContext';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { SectorsOverviewPage } from './pages/SectorsOverviewPage';
import { SectorPage } from './pages/SectorPage';
import { SubcategoryPage } from './pages/SubcategoryPage';
import { ProductsCataloguePage } from './pages/ProductsCataloguePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { CertificationsPage } from './pages/CertificationsPage';
import { InfrastructurePage } from './pages/InfrastructurePage';
import { ContactPage } from './pages/ContactPage';
import { RequestQuotePage } from './pages/RequestQuotePage';
import { AdminPage } from './pages/AdminPage';

function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <p className="font-mono text-sm font-semibold text-[#164E91]">404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-[#092D62]">Page Not Found</h1>
      <p className="mt-3 text-sm text-[#526074]">
        The page you requested is unavailable. Explore our twelve business sectors or return to the homepage.
      </p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <Link
          to="/"
          className="px-5 py-2.5 rounded-md bg-[#092D62] text-white text-sm font-semibold hover:bg-[#164E91]"
        >
          Go to Homepage
        </Link>
        <Link
          to="/products"
          className="px-5 py-2.5 rounded-md border border-slate-300 text-sm font-semibold text-[#092D62] hover:bg-[#F4F6F9]"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AdminAuthProvider>
        <CatalogProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/sectors" element={<SectorsOverviewPage />} />
                <Route path="/sectors/:sectorSlug" element={<SectorPage />} />
                <Route path="/sectors/:sectorSlug/:subcategorySlug" element={<SubcategoryPage />} />
                <Route path="/products" element={<ProductsCataloguePage />} />
                <Route
                  path="/products/:sectorSlug/:subcategorySlug/:productSlug"
                  element={<ProductDetailPage />}
                />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/certifications" element={<CertificationsPage />} />
                <Route path="/infrastructure" element={<InfrastructurePage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/request-quote" element={<RequestQuotePage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </CatalogProvider>
      </AdminAuthProvider>
    </ThemeProvider>
  );
}
