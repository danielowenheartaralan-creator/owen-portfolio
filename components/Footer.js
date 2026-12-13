export default function Footer({ year = 2026 }) {
  return (
    <footer className="bg-[#3b2418] text-[#f7efe3] px-8 py-8">
      <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-4">
        <h3 className="text-xl font-bold">
          ☕ Daniel.
        </h3>


        <p className="text-sm text-[#e8d5bd]">
          © {year} Daniel. Crafted with coffee and code.
        </p>


        <a
          href="#home"
          className="text-sm hover:underline"
        >
          Back to Top ↑
        </a>
      </div>
    </footer>
  );
}