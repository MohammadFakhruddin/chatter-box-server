// src/Component/TagSection.jsx
const TagSection = ({ onSelectTag }) => {
  const tags = [
    "javascript",
    "react",
    "mongodb",
    "express",
    "nodejs",
    "jwt",
    "vercel",
    "useEffect",
    "closures",
    "fullstack",
    "vscode",
    "authentication",
    "async",
    "vue",
    "angular"
  ];

  return (
    <section className="py-6 px-4 w-11/12 mx-auto mt-20">
      <h2 className="text-xl font-bold mb-4 text-black">Browse by Tags</h2>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, i) => (
          <button
            key={i}
            onClick={() => onSelectTag(tag)}
  className="badge cursor-pointer bg-white text-black border border-black hover:bg-black hover:text-white transition-all"
          >
            #{tag}
          </button>
        ))}
      </div>
    </section>
  );
};

export default TagSection;
