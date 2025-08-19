import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

const ManagesUsers = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/users?search=${search}`);
      setUsers(res.data.users);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search]);

  const makeAdmin = async (email) => {
    try {
      await axios.patch(`http://localhost:5000/users/${email}/make-admin`);
      toast.success("User promoted to Admin ✅"); 
      fetchUsers();
    } catch (error) {
      console.log(error);
      toast.error("Failed to promote user."); 
    }
  };

  return (
    <section className="min-h-screen bg-[#5EEAD4] p-6 rounded-lg">
      <div className="max-w-6xl mx-auto space-y-6">
        <h2 className="text-3xl font-bold text-black mb-4">Manage Users</h2>

        {/* Search Box */}
        <div className="bg-white p-4 rounded-xl shadow flex justify-between items-center">
          <input
            type="text"
            placeholder="Search user by name or email..."
            className="input input-bordered w-full sm:w-80 text-white"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="table w-full text-black">
            <thead className="bg-gray-100 text-black">
              <tr>
                <th className="text-left px-4 py-2">Name</th>
                <th className="text-left px-4 py-2">Email</th>
                <th className="text-center px-4 py-2">Role</th>
                <th className="text-center px-4 py-2">Membership</th>
              </tr>
            </thead>
            <tbody>
              {users?.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-4">
                    No users found.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user._id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-2">{user.name}</td>
                    <td className="px-4 py-2">{user.email}</td>
                    <td className="px-4 py-2 text-center">
                      {user.role === "admin" ? (
                        <span className="px-2 py-1 bg-green-200 text-green-800 rounded-full font-semibold">
                          Admin
                        </span>
                      ) : (
                        <button
                          className="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold rounded-full transition"
                          onClick={() => makeAdmin(user.email)}
                        >
                          Make Admin
                        </button>
                      )}
                    </td>
                    <td className="px-4 py-2 text-center">
                      {user.isMember ? (
                        <span className="px-2 py-1 bg-black text-[#5EEAD4] rounded-full font-semibold">
                          Gold
                        </span>
                      ) : (
                        <span className="px-2 py-1 bg-gray-200 text-black rounded-full font-semibold">
                          Free
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ManagesUsers;
