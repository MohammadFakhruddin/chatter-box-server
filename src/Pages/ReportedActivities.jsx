import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

const ReportedActivities = () => {
  const [reportedComments, setReportedComments] = useState([]);
  const [selectedComment, setSelectedComment] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchReports = async () => {
    try {
      const res = await axios.get("http://localhost:5000/reported-comments");
      setReportedComments(res.data || []);
    } catch (err) {
      console.error("Failed to load reports:", err);
      toast.error("Failed to fetch reported comments.");
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleResolve = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/comments/${id}/resolve-report`);
      toast.success("✅ Comment report resolved.");
      fetchReports();
    } catch (err) {
      console.error("Resolve failed:", err);
      toast.error("❌ Failed to resolve comment.");
    }
  };


const handleDelete = (id) => {
  toast(
    (t) => (
      <div className="flex flex-col gap-2">
        <span>Are you sure you want to delete this comment?</span>
        <div className="flex justify-end gap-2">
          <button
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 text-black"
            onClick={() => toast.dismiss(t.id)}
          >
            Cancel
          </button>
          <button
            className="px-3 py-1 bg-red-500 rounded hover:bg-red-600 text-white"
            onClick={async () => {
              try {
                const token = localStorage.getItem("token");
                const response = await axios.delete(`http://localhost:5000/comments/${id}`, {
                  headers: { Authorization: `Bearer ${token}` },
                });

                if (response.data?.success) {
                  toast.success("🗑️ Comment deleted successfully.");
                  fetchReports();
                } else {
                  toast.error("❌ Could not delete comment.");
                }
              } catch (err) {
                console.error("Delete failed:", err.response?.data || err.message);
                toast.error("❌ Failed to delete comment.");
              } finally {
                toast.dismiss(t.id);
              }
            }}
          >
            Delete
          </button>
        </div>
      </div>
    ),
    { duration: Infinity } 
  );
};


  return (
    <section className="min-h-screen bg-[#5EEAD4] p-6 rounded-lg">
      <div className="max-w-7xl mx-auto space-y-6">
        <h2 className="text-2xl font-bold text-black  mb-6">
          Reported Comments Dashboard
        </h2>

        {reportedComments.length === 0 ? (
          <p className="text-center text-gray-700 font-medium">No reported comments at the moment.</p>
        ) : (
          <div className="overflow-x-auto bg-white rounded-xl shadow-lg p-4">
            <table className="table w-full text-black">
              <thead className="bg-gray-100 text-black">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Comment</th>
                  <th>Feedback</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reportedComments.map((comment, index) => (
                  <tr key={comment._id} className="hover:bg-gray-50 transition">
                    <td>{index + 1}</td>
                    <td>{comment.commenterName || "N/A"}</td>
                    <td>{comment.commenterEmail || "N/A"}</td>
                    <td>
                      {comment.commentText?.length > 25 ? (
                        <>
                          {comment.commentText.slice(0, 25)}...
                          <button
                            onClick={() => {
                              setSelectedComment(comment);
                              setIsModalOpen(true);
                            }}
                            className="ml-1 text-[#5EEAD4] underline text-sm"
                          >
                            Read More
                          </button>
                        </>
                      ) : (
                        comment.commentText || "No comment"
                      )}
                    </td>
                    <td>{comment.reportFeedback || "N/A"}</td>
                    <td>
                      <span
                        className={`px-2 py-1 rounded-full text-sm font-semibold ${
                          comment.reportStatus === "resolved"
                            ? "bg-green-200 text-green-800"
                            : "bg-yellow-200 text-yellow-800"
                        }`}
                      >
                        {comment.reportStatus || "Pending"}
                      </span>
                    </td>
                    <td className="flex flex-wrap gap-2">
                      {comment.reportStatus !== "resolved" && (
                        <button
                          className="px-2 py-1 btn-success rounded text-white text-sm hover:bg-green-600 transition"
                          onClick={() => handleResolve(comment._id)}
                        >
                          Resolve
                        </button>
                      )}
                      <button
                        className="px-2 py-1 btn-error rounded text-white bg-orange-700 text-sm hover:bg-red-600 transition"
                        onClick={() => handleDelete(comment._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Modal */}
        {isModalOpen && selectedComment && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
            <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-xl">
              <h3 className="text-xl font-semibold mb-4">Full Comment</h3>
              <p className="text-gray-800 mb-6">{selectedComment.commentText}</p>
              <div className="text-right">
                <button
                  className="px-4 py-2 bg-[#5EEAD4] hover:bg-teal-400 text-black font-semibold rounded transition"
                  onClick={() => setIsModalOpen(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ReportedActivities;
