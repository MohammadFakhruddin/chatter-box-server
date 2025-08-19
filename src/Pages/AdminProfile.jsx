import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthContext";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#5EEAD4", "#ccc", "#888"];

const AdminProfile = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ posts: 0, comments: 0, users: 0 });
  const [tag, setTag] = useState("");
  const [tags, setTags] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [postsRes, commentsRes, usersRes, tagsRes] = await Promise.all([
          axios.get("http://localhost:5000/posts/count"),
          axios.get("http://localhost:5000/comments/count"),
          axios.get("http://localhost:5000/users/count"),
          axios.get("http://localhost:5000/tags"),
        ]);

        setStats({
          posts: postsRes.data.count || 0,
          comments: commentsRes.data.count || 0,
          users: usersRes.data.count || 0,
        });

        const rawTags = tagsRes.data;
        setTags(Array.isArray(rawTags) ? rawTags : []);
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      }
    };

    fetchStats();
  }, []);

  const handleAddTag = async (e) => {
    e.preventDefault();
    if (!tag.trim()) return;

    try {
      await axios.post("http://localhost:5000/tags", { tag: tag.trim() });
      setTag("");
      const res = await axios.get("http://localhost:5000/tags");
      const fetchedTags = res.data;
      setTags(Array.isArray(fetchedTags) ? fetchedTags : []);
    } catch (err) {
      console.error(err);
      alert("Tag already exists or failed to add.");
    }
  };

  const data = [
    { name: "Posts", value: stats.posts },
    { name: "Comments", value: stats.comments },
    { name: "Users", value: stats.users },
  ];

  return (
    <section className="min-h-screen bg-[#5EEAD4] text-white p-6 space-y-8 rounded-lg">
      <h2 className="text-3xl font-bold text-black">Admin Dashboard</h2>

      {/* Admin Info Card */}
      <div className="bg-white text-black rounded-xl shadow p-6 flex flex-col md:flex-row items-center gap-6">
        <img
          src={user?.photoURL || "/default-avatar.png"}
          alt={user?.displayName || "Admin"}
          className="w-24 h-24 rounded-full object-cover border-2 border-[#5EEAD4]"
        />
        <div>
          <h3 className="text-2xl font-bold">{user?.displayName || "Admin Name"}</h3>
          <p className="text-gray-600">{user?.email || "admin@example.com"}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <span className="px-3 py-1 bg-[#5EEAD4] text-black rounded-full font-semibold">
              Posts: {stats.posts}
            </span>
            <span className="px-3 py-1 bg-[#5EEAD4] text-black rounded-full font-semibold">
              Comments: {stats.comments}
            </span>
            <span className="px-3 py-1 bg-[#5EEAD4] text-black rounded-full font-semibold">
              Users: {stats.users}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Posts", value: stats.posts },
          { label: "Comments", value: stats.comments },
          { label: "Users", value: stats.users },
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-white text-black rounded-xl shadow p-6 flex flex-col items-center hover:shadow-xl transition"
          >
            <h3 className="text-lg font-semibold mb-2">{item.label}</h3>
            <span className="text-3xl font-bold text-[#5EEAD4]">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="bg-white rounded-xl shadow p-6 text-black">
        <h3 className="text-xl font-semibold mb-4 text-black">Site Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" outerRadius={100} label>
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ backgroundColor: "#fff", border: "1px solid #ccc", color: "#000" }}
              itemStyle={{ color: "#000" }}
            />
            <Legend
              wrapperStyle={{ color: "#000" }}
              iconType="circle"
              formatter={(value) => <span className="text-black">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>


      {/* Add Tag Section */}
      <div className="bg-white rounded-xl shadow p-6 text-black">
        <h3 className="text-xl font-semibold mb-4 text-black">Manage Tags</h3>
        <form onSubmit={handleAddTag} className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            className="input input-bordered w-full text-white"
            placeholder="Enter tag (e.g., React)"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
          />
          <button
            className="bg-[#5EEAD4] text-black font-semibold px-4 py-2 rounded hover:bg-teal-400 transition"
            type="submit"
          >
            Add
          </button>
        </form>

        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((t, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-black text-[#5EEAD4] border border-[#5EEAD4] rounded-full text-sm"
              >
                #{t.tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminProfile;
