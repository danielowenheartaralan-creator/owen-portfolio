export default function ProjectCard({ title, description, technologies }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-[#e8d5bd]">
      <h3 className="text-xl font-bold text-[#3b2418] mb-3">
        {title}
      </h3>


      <p className="text-[#6f4e37] mb-4">
        {description}
      </p>


      <p className="text-sm text-[#6f4e37]">
        <strong>Tech Stack:</strong> {technologies}
      </p>
    </div>
  );
}