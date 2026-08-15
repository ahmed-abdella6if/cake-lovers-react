import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import SiteLayout from './components/layout/SiteLayout';
import Home from './pages/Home';
import AdminApp from './admin/AdminApp';

function Site() {
  return (
    <LanguageProvider>
      <SiteLayout>
        <Home />
      </SiteLayout>
    </LanguageProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="/*" element={<Site />} />
      </Routes>
    </BrowserRouter>
  );
}
