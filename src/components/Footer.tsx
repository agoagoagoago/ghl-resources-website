export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#2a2a2a] py-8 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-[family-name:var(--font-playfair)] text-[#c9a84c] text-lg font-semibold">
          GHL Resources
        </span>
        <p className="text-[#707070] text-sm">
          &copy; {new Date().getFullYear()} GHL Resources Pte Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
