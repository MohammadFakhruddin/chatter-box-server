import { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

const MakeAnnouncement = () => {
  const [formData, setFormData] = useState({
    authorImage: "",
    authorName: "",
    title: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const announcementData = {
        ...formData,
        createdAt: new Date().toISOString(),
      };

      await axios.post("http://localhost:5000/announcements", announcementData);
      toast.success("✅ Announcement made successfully!");
      setFormData({ authorImage: "", authorName: "", title: "", description: "" });
    } catch (err) {
      console.error("❌ Failed to make announcement", err);
      toast.error("❌ Failed to make announcement.");
    }
  };

  return (
    <section className="min-h-screen bg-[#5EEAD4] flex justify-center items-start p-6 rounded-lg">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full rounded-xl shadow-lg p-6 space-y-4"
      >
        <h2 className="text-2xl font-bold text-black mb-4 ">
          Make Announcement
        </h2>

        <input
          type="text"
          name="authorImage"
          value={formData.authorImage}
          onChange={handleChange}
          className="input input-bordered w-full"
          placeholder="Author Image URL"
          required
        />
        <input
          type="text"
          name="authorName"
          value={formData.authorName}
          onChange={handleChange}
          className="input input-bordered w-full"
          placeholder="Author Name"
          required
        />
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="input input-bordered w-full"
          placeholder="Announcement Title"
          required
        />
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="textarea textarea-bordered w-full"
          placeholder="Announcement Description"
          required
        />
        <button
          type="submit"
          className="bg-black text-[#5EEAD4] font-semibold w-full py-2 rounded hover:bg-gray-900 transition"
        >
          Submit
        </button>
      </form>
    </section>
  );
};

export default MakeAnnouncement;
