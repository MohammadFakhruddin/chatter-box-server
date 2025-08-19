import { Outlet, NavLink } from "react-router";

const AdminDashboard = () => {
  return (
<div className="flex flex-col md:flex-row min-h-screen">
  {/* Sidebar */}
<aside className="w-full md:w-64 p-4 bg-white text-black shadow-lg rounded-xl">
  <h2 className="text-xl font-bold mb-4 text-black border-b pb-2">Admin Panel</h2>
  <ul className="space-y-2">
    <li>
      <NavLink
        to="/admin-dashboard/admin-profile"
        className={({ isActive }) =>
          `block w-full px-4 py-2 rounded-lg transition-all font-medium ${
            isActive
              ? "bg-[#5EEAD4] text-black"
              : "bg-gray-100 text-gray-800 hover:bg-[#5EEAD4] hover:text-black"
          }`
        }
      >
        Admin Profile
      </NavLink>
    </li>
    <li>
      <NavLink
        to="/admin-dashboard/manage-users"
        className={({ isActive }) =>
          `block w-full px-4 py-2 rounded-lg transition-all font-medium ${
            isActive
              ? "bg-[#5EEAD4] text-black"
              : "bg-gray-100 text-gray-800 hover:bg-[#5EEAD4] hover:text-black"
          }`
        }
      >
        Manage Users
      </NavLink>
    </li>
    <li>
      <NavLink
        to="/admin-dashboard/reported-activities"
        className={({ isActive }) =>
          `block w-full px-4 py-2 rounded-lg transition-all font-medium ${
            isActive
              ? "bg-[#5EEAD4] text-black"
              : "bg-gray-100 text-gray-800 hover:bg-[#5EEAD4] hover:text-black"
          }`
        }
      >
        Reported Comments
      </NavLink>
    </li>
    <li>
      <NavLink
        to="/admin-dashboard/make-announcement"
        className={({ isActive }) =>
          `block w-full px-4 py-2 rounded-lg transition-all font-medium ${
            isActive
              ? "bg-[#5EEAD4] text-black"
              : "bg-gray-100 text-gray-800 hover:bg-[#5EEAD4] hover:text-black"
          }`
        }
      >
        Make Announcement
      </NavLink>
    </li>
  </ul>
</aside>


  {/* Main content */}
  <main className="flex-1 p-4 md:p-6">
    <Outlet />
  </main>
</div>

  );
};

export default AdminDashboard;
