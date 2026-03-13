function Sidebar() {
  return (
    <div style={{
      width: "200px",
      background: "#1e293b",
      color: "white",
      height: "100vh",
      padding: "20px"
    }}>
      <h2>TaskForge</h2>

      <ul>
        <li>Dashboard</li>
        <li>My Tasks</li>
        <li>Profile</li>
      </ul>
    </div>
  );
}

export default Sidebar;