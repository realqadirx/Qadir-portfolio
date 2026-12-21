// Compact technology chip row shared by projects and case studies.
const TagRow = ({ tags }) => {
  return (
    <div className="flex flex-wrap gap-2.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3 py-2 text-xs font-semibold text-cyan-300"
        >
          {tag}
        </span>
      ))}
    </div>
  );
};

export default TagRow;
