import React from 'react';
import { Link, Outlet } from "react-router";


const Dashboard = () => {
  return (


    <div className="min-h-screen flex">
      {/* Sidebar */}
<aside className="w-64 bg-[#5EEAD4] min-h-screen p-6 rounded-lg shadow-lg text-black">
  <h2 className="text-2xl font-bold mb-8 text-black">📋 Dashboard</h2>
  <ul className="space-y-4">
    <li>
      <Link
        to="/dashboard/myprofile"
        className="block bg-white text-black rounded-xl shadow px-4 py-2 font-semibold hover:bg-gray-100 transition"
      >
        My Profile
      </Link>
    </li>
    <li>
      <Link
        to="/dashboard/addpost"
        className="block bg-white text-black rounded-xl shadow px-4 py-2 font-semibold hover:bg-gray-100 transition"
      >
        Add Post
      </Link>
    </li>
    <li>
      <Link
        to="/dashboard/myposts"
        className="block bg-white text-black rounded-xl shadow px-4 py-2 font-semibold hover:bg-gray-100 transition"
      >
        📝 My Posts
      </Link>
    </li>
  </ul>
</aside>

      {/* Main Content */}
      <main className="flex-1 p-8 bg-base-100">
        <Outlet />
      </main>
    </div>
  );
};


export default Dashboard;
