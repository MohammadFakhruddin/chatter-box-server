import { useState, useEffect } from "react";
import { Link } from "react-router";
import { FaArrowUp, FaArrowDown, FaFire } from "react-icons/fa";


const AllPosts = ({ posts, page, setPage, totalPages }) => {
  const [sortedPosts, setSortedPosts] = useState([]);
  const [sortOrder, setSortOrder] = useState("desc"); // default: newest first

  useEffect(() => {
    if (posts) {
      const sorted = [...posts].sort((a, b) => {
        if (sortOrder === "asc") {
          return new Date(a.createdAt) - new Date(b.createdAt);
        } else {
          return new Date(b.createdAt) - new Date(a.createdAt);
        }
      });
      setSortedPosts(sorted);
    }
  }, [posts, sortOrder]);

  const calculateVoteDiff = (post) => post.upVote - post.downVote;

  return (
    <div className="mt-20 px-4 w-11/12 mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-black">All Posts</h2>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="input input-bordered w-48"
        >
          <option value="desc">Newest First</option>
          <option value="asc">Oldest First</option>
        </select>
      </div>

      <div className="grid gap-6">
        {sortedPosts?.map((post, index) => (
          <div
            key={index}
            className="bg-black shadow-lg rounded-xl p-5 flex flex-col md:flex-row gap-4 border border-gray-800 hover:border-[#5EEAD4] transition-all"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full md:w-52 rounded-xl object-cover"
            />
            <div className="flex flex-col justify-between flex-1">
              <div>
                {/* Author Info */}
                <div className="flex items-center gap-2 mb-2">
                  <img
                    src={post.author.photo}
                    className="w-8 h-8 rounded-full border border-[#5EEAD4]"
                    alt="author"
                  />
                  <span className="font-medium text-white">{post.author.name}</span>
                  <span className="text-sm text-gray-400">
                    · {new Date(post.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white">{post.title}</h3>

                {/* Tags */}
                <div className="flex gap-2 flex-wrap mt-3">
                  {post.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 rounded-full text-xs bg-[#5EEAD4] text-black font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Post stats */}

<div className="flex justify-between items-center mt-4 text-sm text-gray-400">
  <span>💬 {post.commentCount} comments</span>
  <span className="flex items-center gap-2">
    <FaArrowUp className="text-green-400" /> {post.upVote} | 
    <FaArrowDown className="text-red-500" /> {post.downVote} = 
    <FaFire className="text-yellow-400" /> {calculateVoteDiff(post)}
  </span>
</div>


              {/* See full post */}
              <div className="mt-4">
                <Link
                  to={`/post/${post._id}`}
                  className="inline-block px-4 py-2 rounded-lg bg-[#5EEAD4] text-black font-semibold hover:bg-white hover:text-black transition-all"
                >
                  See Full Post
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-8 space-x-2">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={`px-4 py-2 rounded-full border-2 font-medium transition-all duration-300 
              ${
                page === i + 1
                  ? "bg-[#5EEAD4] text-black border-[#5EEAD4] shadow-md"
                  : "bg-black text-white border-white hover:bg-white hover:text-black"
              }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AllPosts;
