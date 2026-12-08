import { type ReactElement } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "./components/ErrorBoundary";
import { ProtectedRoute } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import Account from "./pages/Account";
import Article from "./pages/Article";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home";
import Learn from "./pages/Learn";
import LandingNew from "./pages/LandingNew";
import Marketplace from "./pages/Marketplace";
import NotFound from "./pages/NotFound";
import Passwords from "./pages/Passwords";
import Projects from "./pages/Projects";
import Reports from "./pages/Reports";
import ResetPassword from "./pages/ResetPassword";
import Settings from "./pages/Settings";
import Services from "./pages/Services";
import Threats from "./pages/Threats";
import VerifyEmail from "./pages/VerifyEmail";

const PUBLIC_ROUTES: Record<string, ReactElement> = {
  "/": <Home />,
  "/landing-new": <LandingNew />,
  "/learn": <Learn />,
  "/learn/what-is-cybersecurity": <Article />,
  "/auth": <Auth />,
  "/login": <Auth />,
  "/signup": <Auth />,
  "/forgot-password": <ForgotPassword />,
  "/reset-password": <ResetPassword />,
  "/verify-email": <VerifyEmail />,
  "/services": <Services />,
  "/marketplace": <Marketplace />,
  "/404": <NotFound />,
};

const PROTECTED_ROUTES: Record<string, ReactElement> = {
  "/dashboard": <Dashboard />,
  "/projects": <Projects />,
  "/reports": <Reports />,
  "/threats": <Threats />,
  "/passwords": <Passwords />,
  "/settings": <Settings />,
  "/account": <Account />,
  "/profile": <Account />,
};

function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const protectedPage = PROTECTED_ROUTES[path];
  const page: ReactElement = protectedPage ? <ProtectedRoute>{protectedPage}</ProtectedRoute> : PUBLIC_ROUTES[path] ?? <NotFound />;

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          {page}
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
