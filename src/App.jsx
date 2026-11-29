import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import ScrollToTop from './components/ScrollToTop';
// Add page imports here
import Home from './pages/Home';
import ScreeningPage from './pages/ScreeningPage';
import ReportPage from './pages/ReportPage';
import SessionsPage from './pages/SessionsPage';
import ProjectDoc from './pages/ProjectDoc';

document.documentElement.dir = 'rtl';
document.documentElement.lang = 'ar';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/screening" element={<ScreeningPage />} />
    <Route path="/report" element={<ReportPage />} />
    <Route path="/sessions" element={<SessionsPage />} />
    <Route path="/project-doc" element={<ProjectDoc />} />
    <Route path="*" element={<PageNotFound />} />
  </Routes>
);

function App() {

  return (
    <QueryClientProvider client={queryClientInstance}>
      <Router basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <ScrollToTop />
        <AppRoutes />
      </Router>
      <Toaster />
    </QueryClientProvider>
  )
}

export default App