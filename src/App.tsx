import { useState, useEffect } from "react";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SplashScreen } from "./components/SplashScreen";
import { Onboarding } from "./components/Onboarding";
import { Login } from "./components/Login";
import { AuthenticatedApp } from "./components/AuthenticatedApp";

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

type AppState = "splash" | "onboarding" | "login" | "authenticated";

export default function App() {
  const [appState, setAppState] = useState<AppState>("splash");

  const handleSplashComplete = () => {
    // Check if user has completed onboarding
    const hasCompletedOnboarding = localStorage.getItem("hasCompletedOnboarding");
    const isAuthenticated = localStorage.getItem("isAuthenticated");

    if (hasCompletedOnboarding === "true") {
      if (isAuthenticated === "true") {
        setAppState("authenticated");
      } else {
        setAppState("login");
      }
    } else {
      setAppState("onboarding");
    }
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem("hasCompletedOnboarding", "true");
    setAppState("login");
  };

  const handleLogin = (userRole: string) => {
    localStorage.setItem("isAuthenticated", "true");
    localStorage.setItem("userRole", userRole);
    setAppState("authenticated");
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userRole");
    setAppState("login");
  };

  const renderContent = () => {
    switch (appState) {
      case "splash":
        return <SplashScreen onComplete={handleSplashComplete} />;
      case "onboarding":
        return <Onboarding onComplete={handleOnboardingComplete} />;
      case "login":
        return <Login onLogin={handleLogin} />;
      case "authenticated":
        return <AuthenticatedApp onLogout={handleLogout} />;
      default:
        return <SplashScreen onComplete={handleSplashComplete} />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      {renderContent()}
    </QueryClientProvider>
  );
}