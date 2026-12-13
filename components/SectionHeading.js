export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-10">
      <h2 className="text-3xl font-bold text-[#3b2418] mb-3">
        {title}
      </h2>


      <p className="text-[#6f4e37]">
        {subtitle}
      </p>
    </div>
  );
}