import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../Provider/AuthContext";

const MyProfile = () => {
  const { user } = useContext(AuthContext);
  const [userPosts, setUserPosts] = useState([]);
  const [totalPosts, setTotalPosts] = useState(0);

  useEffect(() => {
    if (user?.email) {
      axios
        .get(`http://localhost:5000/posts/user/${user.email}`)
        .then((res) => {
          const sorted = res.data.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
          );
          setUserPosts(sorted.slice(0, 3));
          setTotalPosts(res.data.length);
        })
        .catch((err) => console.error("Failed to fetch posts:", err));
    }
  }, [user?.email]);

  return (
    <div className="min-h-screen bg-[#5EEAD4] py-10 px-4">
      <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-xl">
        {/* User Info */}
        <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
          <img
            src={user?.photoURL}
            className="w-24 h-24 rounded-full border-2 border-gray-200"
            alt="User"
          />
          <div>
            <h2 className="text-2xl font-bold text-black">{user?.displayName}</h2>
            <p className="text-gray-600">{user?.email}</p>

            {/* Badges */}
            <div className="mt-2 flex gap-2 flex-wrap">
              {user?.isGoldMember ? (
                <div className="bg-white text-black px-3 py-1 rounded-full shadow text-sm font-semibold">
                  🥇 Gold Member
                </div>
              ) : (
                <div className="bg-white text-gray-700 px-3 py-1 rounded-full shadow text-sm font-semibold">
                  🥉 Bronze Member
                </div>
              )}
            </div>

            {/* Total Posts */}
            <p className="mt-2 text-sm text-gray-600">
              🧾 Total Posts: <strong>{totalPosts}</strong>
            </p>
          </div>
        </div>

        {/* Recent Posts */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-black">Recent Posts</h3>
          {userPosts.length ? (
            <div className="grid gap-4">
              {userPosts.map((post, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-white border rounded-xl shadow-sm hover:shadow-md transition"
                >
                  <h4 className="font-bold text-lg text-black">{post.title}</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    🗓️ {new Date(post.createdAt).toLocaleDateString()} | 💬{" "}
                    {post.commentCount || 0} Comments
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {post.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="bg-white text-gray-800 px-2 py-1 rounded-full text-xs font-medium shadow"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-700">No posts yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
