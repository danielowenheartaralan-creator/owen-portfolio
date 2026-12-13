export default function HighlightCard({ title, value }) {
  return (
    <div className="bg-[#e8d5bd] p-6 rounded-2xl text-center">
      <h3 className="text-lg font-bold text-[#3b2418] mb-2">
        {title}
      </h3>


      <p className="text-[#6f4e37]">
        {value}
      </p>
    </div>
  );
}