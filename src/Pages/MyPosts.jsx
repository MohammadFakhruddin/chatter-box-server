import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthContext";
import axios from "axios";
import { Link } from "react-router";

const MyPosts = () => {
  const { user } = useContext(AuthContext);
  const [myPosts, setMyPosts] = useState([]);

  useEffect(() => {
    if (user?.email) {
      axios
        .get(`http://localhost:5000/posts/user/${user.email}`)
        .then((res) => setMyPosts(res.data))
        .catch((err) => console.error(err));
    }
  }, [user]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      axios
        .delete(`http://localhost:5000/posts/${id}`)
        .then(() => setMyPosts((prev) => prev.filter((post) => post._id !== id)))
        .catch((err) => console.error(err));
    }
  };

  return (
    <div className="min-h-screen bg-[#5EEAD4] p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-2 text-black">📝 My Posts</h2>
        <p className="text-gray-700 mb-4">
          You have created <strong>{myPosts.length}</strong>{" "}
          {myPosts.length === 1 ? "post" : "posts"}.
        </p>

        {myPosts.length >= 5 && (
          <div className="mb-4 p-4 bg-white border border-gray-300 rounded-md text-sm text-black">
            You have reached the limit of 5 posts. To add more posts, please{" "}
            <Link to="/membership" className="underline text-black font-semibold">
              become a member
            </Link>
            .
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="table w-full border border-gray-200">
            <thead className="bg-white text-black">
              <tr>
                <th className="border-b border-gray-200">Title</th>
                <th className="border-b border-gray-200">Votes</th>
                <th className="border-b border-gray-200">Comments</th>
                <th className="border-b border-gray-200">Delete</th>
              </tr>
            </thead>
            <tbody>
              {myPosts.map((post) => (
                <tr key={post._id} className="text-black">
                  <td className="border-b border-gray-200">{post.title}</td>
                  <td className="border-b border-gray-200">
                    ⬆ {post.upVote || 0} | ⬇ {post.downVote || 0}
                  </td>
                  <td className="border-b border-gray-200">
                    <Link to={`/comments/${post._id}`}>
                      <button className="bg-white text-black border border-gray-300 px-3 py-1 rounded hover:bg-gray-100 transition">
                        Comment
                      </button>
                    </Link>
                  </td>
                  <td className="border-b border-gray-200">
                    <button
                      onClick={() => handleDelete(post._id)}
                      className="bg-black text-white px-3 py-1 rounded hover:bg-gray-800 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {myPosts.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-4 text-gray-600">
                    No posts yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyPosts;
