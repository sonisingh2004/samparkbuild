import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import JoinPage from "./pages/JoinPage";
import AgentLoginPage from "./pages/AgentLoginPage";

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Layout wrapper (no footer on agent login)
function Layout({ children, noFooter }) {
  return (
    <>
      <Navbar />
      {children}
      {!noFooter && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={<Layout><HomePage /></Layout>}
        />
        <Route
          path="/projects"
          element={<Layout><ProjectsPage /></Layout>}
        />
        <Route
          path="/projects/:id"
          element={<Layout><ProjectDetailPage /></Layout>}
        />
        <Route
          path="/about"
          element={<Layout><AboutPage /></Layout>}
        />
        <Route
          path="/contact"
          element={<Layout><ContactPage /></Layout>}
        />
        <Route
          path="/join"
          element={<Layout><JoinPage /></Layout>}
        />
        <Route
          path="/agent/login"
          element={<Layout noFooter><AgentLoginPage /></Layout>}
        />
        <Route
          path="*"
          element={
            <Layout>
              <div className="min-h-screen flex flex-col items-center justify-center navy-gradient text-white pt-24">
                <p className="text-8xl font-bold gradient-text font-['Playfair_Display'] mb-4">404</p>
                <h1 className="text-2xl font-semibold mb-2">Page Not Found</h1>
                <p className="text-white/50 mb-8">The page you're looking for doesn't exist.</p>
                <a href="/" className="px-6 py-3 gold-gradient text-[#0a0f1e] font-bold rounded-xl">
                  Back to Home
                </a>
              </div>
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
