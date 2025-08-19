import { MdCampaign } from "react-icons/md"; 
import { FaRegCalendarAlt } from "react-icons/fa";

const Announcement = ({ announcements }) => {
  if (!announcements.length) return null;

  return (
    <section className="py-6 px-4 w-11/12 mt-12 mx-auto">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <h2 className="text-xl font-bold text-black">Latest Announcements</h2>
      </div>

      <div className="space-y-4">
        {announcements.map((a, i) => (
          <div
            key={i}
            className="p-4 rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all"
          >
            {/* Author & Date */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <img
                  src={a.authorImage}
                  alt={a.authorName}
                  className="w-8 h-8 rounded-full border border-gray-300"
                />
                <span className="text-sm font-medium text-black">{a.authorName}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-500 text-xs">
                <FaRegCalendarAlt className="text-[#5EEAD4]" />
                <span>{new Date(a.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            {/* Title */}
            <h3 className="text-base font-semibold text-black flex items-center gap-2 mb-1">
              <MdCampaign className="text-[#5EEAD4]" />
              {a.title}
            </h3>

            {/* Description */}
            <p className="text-sm text-gray-600">{a.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Announcement;
