import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import { CookieBanner } from './components/Consent';

// Direct imports for SSR compatibility
import Home from './pages/Home';
import ServiceDetails from './pages/ServiceDetails';
import Company from './pages/Company';
import ContactUs from './pages/ContactUs';
import Portfolio from './pages/Portfolio';
import BloomSwiftPOS from './pages/BloomSwiftPOS';
import BloomLTO from './pages/BloomLTO';
import NotFound from './pages/NotFound';
import PolicyPage from './pages/PolicyPage';
import { policies } from './data/policiesData';

function AppRoutes() {
  return (
    <div className="selection:bg-[#ff6b00] selection:text-white font-sans overflow-x-clip">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/company" element={<Company />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/services/bloomswift-pos" element={<BloomSwiftPOS />} />
        <Route path="/services/bloomlto" element={<BloomLTO />} />
        <Route path="/services/:serviceId" element={<ServiceDetails />} />
        <Route path="/portfolio" element={<Portfolio />} />
        {Object.values(policies).map(policy => (
          <Route key={policy.slug} path={`/${policy.slug}`} element={<PolicyPage policy={policy} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <CookieBanner />
    </div>
  );
}

export default AppRoutes;
