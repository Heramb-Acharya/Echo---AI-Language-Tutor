import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/lib/auth.tsx";
import { setAuthTokenGetter } from "@workspace/api-client-react";
import { useEffect } from "react";

// Add global dark class to html
if (typeof document !== 'undefined') {
  document.documentElement.classList.add('dark');
}

setAuthTokenGetter(() => localStorage.getItem("echo_token"));

const queryClient = new QueryClient();

// Lazy load pages for brevity in this simple structure
import Landing from "@/pages/landing";
import AuthPage from "@/pages/auth";
import Dashboard from "@/pages/dashboard";
import Courses from "@/pages/courses";
import CourseRoadmap from "@/pages/course-roadmap";
import MissionDetail from "@/pages/mission-detail";
import ActiveCall from "@/pages/active-call";
import CallReview from "@/pages/call-review";
import Profile from "@/pages/profile";
import Leaderboard from "@/pages/leaderboard";
import NotFound from "@/pages/not-found";

const ProtectedRoute = ({ component: Component, ...rest }: any) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Redirect to="/auth" />;
  return <Component {...rest} />;
};

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/auth" component={AuthPage} />
      
      <Route path="/dashboard"><ProtectedRoute component={Dashboard} /></Route>
      <Route path="/courses"><ProtectedRoute component={Courses} /></Route>
      <Route path="/courses/:courseId/roadmap"><ProtectedRoute component={CourseRoadmap} /></Route>
      <Route path="/missions/:missionId"><ProtectedRoute component={MissionDetail} /></Route>
      <Route path="/calls/:callId/active"><ProtectedRoute component={ActiveCall} /></Route>
      <Route path="/calls/:callId/review"><ProtectedRoute component={CallReview} /></Route>
      <Route path="/profile"><ProtectedRoute component={Profile} /></Route>
      <Route path="/leaderboard"><ProtectedRoute component={Leaderboard} /></Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AuthProvider>
            <Router />
          </AuthProvider>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
