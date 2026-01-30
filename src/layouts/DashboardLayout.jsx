//Route-Based Layout

import { Outlet, Link } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div style={{ display: "flex" }}>
      <aside style={{ width: "200px" }}>
        <h3>Dashboard</h3>
        <Link to="profile">Profile</Link><br />
        <Link to="settings">Settings</Link>
      </aside>

      <main style={{ marginLeft: "20px" }}>
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;


//<Outlet /> = placeholder for nested routes



//visually  

// /dashboard
//  ├── profile
//  └── settings