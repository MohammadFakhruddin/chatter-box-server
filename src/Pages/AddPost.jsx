import { useContext, useEffect, useState } from "react";
import Select from "react-select";
import axios from "axios";
import { useNavigate, Link } from "react-router";
import { AuthContext } from "../Provider/AuthContext";
import { toast } from "react-hot-toast";

const tagOptions = [
  { value: "javascript", label: "JavaScript" },
  { value: "react", label: "React" },
  { value: "node", label: "Node.js" },
  { value: "mongodb", label: "MongoDB" },
  { value: "frontend", label: "Frontend" },
  { value: "backend", label: "Backend" },
];

const AddPost = () => {
  const { user } = useContext(AuthContext);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  const [postCount, setPostCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.email) {
      axios
        .get(`http://localhost:5000/posts/count/${user.email}`)
        .then((res) => {
          setPostCount(res.data.count);
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const postData = {
      author: {
        name: user?.displayName || "",
        email: user?.email || "",
        photo: user?.photoURL || "",
      },
      title,
      description,
      tags: selectedTags.map((tag) => tag.value),
      createdAt: new Date().toISOString(),
      image,
      upVote: 0,
      downVote: 0,
      commentCount: 0,
    };

    try {
      await axios.post("http://localhost:5000/posts", postData);
      toast.success("✅ Post added successfully!");
      navigate("/dashboard/myposts");
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to add post.");
    }
  };

  if (loading) return <p className="text-center mt-10 text-black">Loading...</p>;

  if (postCount >= 5) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#5EEAD4] p-4">
        <div className="max-w-xl w-full p-6 bg-white border border-red-300 rounded-xl shadow-lg text-center">
          <h2 className="text-2xl font-bold text-red-700 mb-4">🚫 Post Limit Reached</h2>
          <p className="text-gray-700 mb-6">
            You’ve reached the limit of 5 posts as a normal user. Become a member to post more!
          </p>
          <Link to="/membership">
            <button className="btn btn-primary px-6">Become a Member</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#5EEAD4] py-10 px-4">
      <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-xl">
        <h2 className="text-2xl font-bold mb-6 text-black">📢 Add New Post</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Author Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label text-black">Author Name</label>
              <input
                type="text"
                className="input input-bordered w-full bg-white text-black"
                value={user.displayName}
                disabled
              />
            </div>
            <div>
              <label className="label text-black">Author Email</label>
              <input
                type="email"
                className="input input-bordered w-full bg-white text-black"
                value={user.email}
                disabled
              />
            </div>
          </div>
          <div>
            <label className="label text-black">Author Image</label>
            <input
              type="text"
              className="input input-bordered w-full bg-white text-black"
              value={user.photoURL}
              disabled
            />
          </div>

          {/* Post Title */}
          <div>
            <label className="label text-black">Post Title</label>
            <input
              type="text"
              className="input input-bordered w-full bg-white text-black"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="label text-black">Post Description</label>
            <textarea
              className="textarea textarea-bordered w-full bg-white text-black"
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          {/* Tags */}
          <div>
            <label className="label text-black">Tags</label>
            <Select
              options={tagOptions}
              isMulti
              className="react-select-container"
              classNamePrefix="react-select"
              value={selectedTags}
              onChange={setSelectedTags}
              styles={{
                control: (base) => ({ ...base, backgroundColor: "#ffffff", color: "#000" }),
                multiValue: (base) => ({ ...base, backgroundColor: "#ffffff", color: "#000", border: "1px solid #ccc" }),
                multiValueLabel: (base) => ({ ...base, color: "#000" }),
                option: (base, state) => ({ ...base, color: "#000", backgroundColor: state.isFocused ? "#f0f0f0" : "#fff" }),
              }}
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="label text-black">Post Image URL</label>
            <input
              type="text"
              className="input input-bordered w-full bg-white text-black"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Enter image URL"
              required
            />
          </div>

          {/* Submit */}
          <button className="btn bg-[#5EEAD4] w-full mt-4">Submit Post</button>
        </form>
      </div>
    </div>
  );
};

export default AddPost;
