import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
  // Check if a user was already logged in (saved in localStorage)
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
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
