export function AnnouncementBanner() {
  return (
    <div className="bg-gradient-to-r from-[#E11D2E] via-[#C51828] to-[#E11D2E] bg-[length:200%_100%] text-white py-3 px-4 text-center animate-gradient-x">
      <div className="flex items-center justify-center gap-2 flex-wrap">
        <span className="text-lg font-bold tracking-wide">🎉 BLACK FRIDAY SALE!</span>
        <span className="text-base font-semibold">30% OFF Peptides</span>
        <span className="text-sm font-medium px-3 py-1 bg-white/20 rounded-md backdrop-blur-sm border border-white/30">
          Code: <span className="font-bold">BLACKFRIDAY30</span>
        </span>
      </div>
    </div>
  );
}