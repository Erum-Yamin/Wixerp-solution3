import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home'; 
import Services from './pages/Services';
import Shopify from './pages/Shopify';
import CustomWebsiteDesign from './pages/CustomWebsiteDesign';
import WebAppDevelopment from './pages/WebAppDevelopment';
import MobileAppDevelopment from './pages/MobileAppDevelopment';
import EcommerceDevelopment from './pages/EcommerceDevelopment';
import ERPSolutions from './pages/ERPSolutions'; 
import AboutUs from './pages/AboutUs';
import CompanyProfile from './pages/CompanyProfile'; 
import ContactUs from './pages/ContactUs';
import Blogs from './pages/Blogs'; 
import Portfolio from './pages/Portfolio'; 
import Careers from './pages/Careers';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/shopify" element={<Shopify />} />
        <Route path="/custom-website-design" element={<CustomWebsiteDesign />} />
        <Route path="/web-app-development" element={<WebAppDevelopment />} />
        <Route path="/mobile-app-development" element={<MobileAppDevelopment />} />
        <Route path="/ecommerce-development" element={<EcommerceDevelopment />} />
        <Route path="/erp-solutions" element={<ERPSolutions />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/company-profile" element={<CompanyProfile />} />
        <Route path="/contact-us" element={<ContactUs />} />
        
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
      </Route>
    </Routes>
  );
}

export default App;