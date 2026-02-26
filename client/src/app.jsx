import { useState } from "react";
import { SentinelProvider } from "./context/SentinelContext";

import Login from "./routes/Login";
import Signup from "./routes/Signup";
import AppLayout from "./layout/AppLayout";

import Dashboard from "./routes/Dashboard";
import Logs from "./routes/Logs";
import Alerts from "./routes/Alerts";
import Incidents from "./routes/Incidents";
import IncidentDetails from "./routes/IncidentDetails";
import Simulator from "./routes/Simulator";

export default function App() {
  const [user, setUser] = useState(null);
  const [route, setRoute] = useState("dashboard");
  const [authView, setAuthView] = useState("login"); // "login" | "signup"

  if (!user) {
    if (authView === "signup") {
      return (
        <Signup
          onSignup={setUser}
          onSwitchToLogin={() => setAuthView("login")}
        />
      );
    }
    return (
      <Login
        onLogin={setUser}
        onSwitchToSignup={() => setAuthView("signup")}
      />
    );
  }

  const renderPage = () => {
    switch (route) {
      case "dashboard":
        return <Dashboard />;
      case "logs":
        return <Logs />;
      case "alerts":
        return <Alerts />;
      case "incidents":
        return <Incidents />;
      case "incidentDetails":
        return <IncidentDetails />;
      case "simulator":
        return <Simulator />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <SentinelProvider>
      <AppLayout setRoute={setRoute}>
        {renderPage()}
      </AppLayout>
    </SentinelProvider>
  );
}