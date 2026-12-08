// Signal & Shield reminder: preserve the existing Aegis shell while adding authenticated account routes.
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Article from "./pages/Article";
import Auth from "./pages/Auth";
import Account from "./pages/Account";
import Home from "./pages/Home";
import Learn from "./pages/Learn";
import LandingNew from "./pages/LandingNew";
import { Dashboard, ForgotPassword, NotFoundPage, Passwords, Profile, Reports, ResetPassword, Settings, Threats, VerifyEmail } from "./pages/PlatformPages";

function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const page = path === "/landing-new" ? <LandingNew /> : path === "/learn" ? <Learn /> : path === "/learn/what-is-cybersecurity" ? <Article /> : path === "/auth" || path === "/login" || path === "/signup" ? <Auth /> : path === "/account" ? <Account /> : path === "/dashboard" ? <Dashboard /> : path === "/profile" ? <Profile /> : path === "/forgot-password" ? <ForgotPassword /> : path === "/reset-password" ? <ResetPassword /> : path === "/verify-email" ? <VerifyEmail /> : path === "/settings" ? <Settings /> : path === "/reports" ? <Reports /> : path === "/threats" ? <Threats /> : path === "/passwords" ? <Passwords /> : path === "/404" ? <NotFoundPage /> : path === "/" ? <Home /> : <NotFoundPage />;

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
