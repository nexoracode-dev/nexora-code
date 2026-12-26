// client/src/App.tsx
import { Switch, Route, Router } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/use-auth";
import { LanguageProvider } from "@/hooks/useLanguage";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ProtectedRoute } from "./lib/protected-route";
import { RoleRoute } from "./lib/role-route";

// Pages
import NotFound from "@/pages/not-found";
import RoleSelection from "@/pages/role-selection";
import AuthPage from "@/pages/auth-page";
import Homepage from "@/pages/enhanced-homepage";
import Dashboard from "@/pages/enhanced-dashboard";
import Analytics from "@/pages/analytics";
import OpportunitiesList from "@/pages/opportunities/list";
import CreateOpportunity from "@/pages/opportunities/create";
import ViewOpportunity from "@/pages/opportunities/view";
import VolunteersList from "@/pages/volunteers/list";
import CreateVolunteer from "@/pages/volunteers/create";
import ApplicationsList from "@/pages/applications/list";
import HoursList from "@/pages/hours/list";
import CertificatesList from "@/pages/certificates/list";

function AppRouter() {
  return (
    <Router hook={useHashLocation}>
      <Switch>
        {/* Public routes */}
        <Route path="/" component={RoleSelection} />
        <Route path="/auth" component={AuthPage} />

        {/* Protected routes */}
        <ProtectedRoute path="/home" component={Homepage} />
        <ProtectedRoute path="/dashboard" component={Dashboard} />
        <RoleRoute
          path="/analytics"
          component={Analytics}
          allowedRoles={["admin"]}
        />

        <ProtectedRoute path="/opportunities" component={OpportunitiesList} />
        <RoleRoute
          path="/opportunities/create"
          component={CreateOpportunity}
          allowedRoles={["admin"]}
        />
        <ProtectedRoute path="/opportunities/:id" component={ViewOpportunity} />

        <RoleRoute
          path="/volunteers"
          component={VolunteersList}
          allowedRoles={["admin"]}
        />
        <RoleRoute
          path="/volunteers/create"
          component={CreateVolunteer}
          allowedRoles={["admin"]}
        />

        <ProtectedRoute path="/applications" component={ApplicationsList} />
        <ProtectedRoute path="/hours" component={HoursList} />
        <ProtectedRoute path="/certificates" component={CertificatesList} />

        {/* 404 */}
        <Route component={NotFound} />
      </Switch>
    </Router>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <LanguageProvider>
          <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
            <TooltipProvider>
              <Toaster />
              <AppRouter />
            </TooltipProvider>
          </ThemeProvider>
        </LanguageProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
