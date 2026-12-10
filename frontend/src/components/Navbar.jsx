function Navbar({ user, onLogout }) {
  const displayName = user?.name || "User";
  const displayRole = user?.role === "admin" ? "admin" : "staff";

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <div className="brand-mark">+</div>
        <span>PharmaTrack</span>
      </div>

      <div className="navbar-user">
        <div className="user-info">
          <div className="user-name">{displayName}</div>
          <span className={`role-badge ${displayRole === "admin" ? "role-admin" : "role-staff"}`}>
            {displayRole}
          </span>
        </div>

        <button type="button" className="btn btn-secondary btn-sm" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
