export function SiteFooter() {
  return (
    <footer className="w-full overflow-hidden bg-black text-white">
      <div
        className="pointer-events-none flex justify-center overflow-hidden pt-6"
        style={{
          maskImage: "linear-gradient(to bottom, black, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      >
        <span className="translate-y-[15%] text-[16vw] leading-none font-black tracking-tighter text-white select-none">
          devjosh
        </span>
      </div>
    </footer>
  );
}
