function Navbar({ user, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <div className="brand-mark">+</div>
        <span>PharmaTrack</span>
      </div>

      <div className="navbar-user">
        <div className="user-info">
          <div className="user-name">{user.name}</div>
          <span className={`role-badge ${user.role === "admin" ? "role-admin" : "role-staff"}`}>
            {user.role}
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
