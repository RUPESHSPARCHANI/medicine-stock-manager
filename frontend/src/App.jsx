import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
  // Safely read saved user from localStorage (prevents crash if storage is corrupted)
  const [user, setUser] = useState(() => {
    try {
      const token = localStorage.getItem("token");
      const savedUser = localStorage.getItem("user");
      if (!token || !savedUser) return null;
      const parsed = JSON.parse(savedUser);
      return parsed && parsed.role ? parsed : null;
    } catch {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      return null;
    }
  });

  // Switch between "login" and "register" when not logged in
  const [authPage, setAuthPage] = useState("login");

  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setAuthPage("login");
  };

  if (user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  if (authPage === "register") {
    return <Register onSwitchToLogin={() => setAuthPage("login")} />;
  }

  return (
    <Login
      onLoginSuccess={handleLoginSuccess}
      onSwitchToRegister={() => setAuthPage("register")}
    />
  );
}

export default App;
