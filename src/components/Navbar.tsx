import { ShoppingCart, Heart, Activity, User, ShieldAlert, Navigation, HelpCircle, PhoneCall, Gift } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  compareCount: number;
  currentView: string;
  setCurrentView: (view: string) => void;
  isAdmin: boolean;
  setIsAdmin: (admin: boolean) => void;
  onOpenCart: () => void;
  onOpenCompare: () => void;
  onOpenWishlist: () => void;
  userEmail?: string;
}

export default function Navbar({
  cartCount,
  wishlistCount,
  compareCount,
  currentView,
  setCurrentView,
  isAdmin,
  setIsAdmin,
  onOpenCart,
  onOpenCompare,
  onOpenWishlist,
  userEmail = "khatoonkhadija363@gmail.com"
}: NavbarProps) {
  const navItems = [
    { id: "store", label: "Showroom" },
    { id: "ai-assistant", label: "AI Concierge 🤖" },
    { id: "emi", label: "EMI Desk" },
    { id: "service", label: "Repair Arena" },
    { id: "directions", label: "Store Locator" },
    { id: "tracking", label: "Track Order 📦" }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-cyan-500/10 bg-cyber-dark/85 backdrop-blur-md">
      {/* Top Ticker Notification */}
      <div className="flex w-full items-center justify-between border-b border-cyan-500/5 bg-gradient-to-r from-cyan-950/40 via-purple-950/20 to-cyan-950/40 px-4 py-1.5 text-center text-[10px] md:text-xs font-mono tracking-wider text-cyan-400">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="inline-block h-1.5 w-1.5 animate-ping rounded-full bg-cyan-400"></span>
          <span>⚡ DIWALI SPECIAL: FLAT 15% OFF VIA COUPON <span className="text-white font-bold bg-cyan-500/20 px-1.5 py-0.5 rounded">VOLTGRID15</span></span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-[11px] text-gray-400">
          <span className="flex items-center gap-1 text-cyan-500/80"><PhoneCall size={12} /> Guwahati Store: +91 98450-XXXXX</span>
          <span>|</span>
          <span className="text-purple-400">📍 Ulubari, Guwahati, Assam</span>
        </div>
      </div>

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        {/* Brand Logo */}
        <div 
          onClick={() => setCurrentView("store")}
          className="flex cursor-pointer items-center gap-2 group"
          id="nav-logo"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-transform group-hover:scale-105">
            <span className="font-display text-xl font-black text-black">V</span>
            {/* Pulsing glow ring */}
            <span className="absolute inset-0 rounded-xl border border-cyan-400/50 animate-pulse-cyan"></span>
          </div>
          <div>
            <span className="font-display text-xl font-extrabold tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              VOLTGRID
            </span>
            <span className="block font-mono text-[9px] tracking-widest text-cyan-400 glow-text-cyan -mt-1 uppercase">
              ELECTRONICS
            </span>
          </div>
        </div>

        {/* Central Nav Menu Links */}
        <div className="hidden lg:flex items-center gap-1 relative">
          {navItems.map((item) => {
            const isAI = item.id === "ai-assistant";
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`px-4 py-2 font-display text-[13px] font-medium tracking-wide rounded-lg transition-all relative ${
                  currentView === item.id 
                    ? isAI
                      ? "text-cyan-400 bg-gradient-to-r from-cyan-500/10 to-purple-505/10 border border-cyan-500/30 shadow-[0_0_15px_rgba(0,240,255,0.1)]"
                      : "text-cyan-400 bg-cyan-500/10" 
                    : isAI
                      ? "text-purple-300 hover:text-white bg-purple-500/5 hover:bg-purple-500/10 border border-purple-500/10 hover:border-purple-500/20 shadow-[0_0_8px_rgba(168,85,247,0.03)]"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {isAI ? (
                  <span className="flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                    </span>
                    {item.label}
                  </span>
                ) : (
                  item.label
                )}
                {currentView === item.id && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-cyan-400 shadow-[0_0_8px_rgba(0,240,255,0.6)]"></span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Interactions Segment */}
        <div className="flex items-center gap-2 md:gap-4 font-sans text-xs">
          
          {/* Comparison List Toggle Button */}
          <button 
            onClick={onOpenCompare}
            title="Comparison List"
            className="p-2 text-gray-400 hover:text-cyan-400 transition-colors relative"
            id="nav-compare"
          >
            <Activity size={20} />
            {compareCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-500 text-[9px] font-bold text-black border border-cyber-dark animate-pulse">
                {compareCount}
              </span>
            )}
          </button>

          {/* Wishlist Button */}
          <button 
            onClick={onOpenWishlist}
            title="Your Wishlist"
            className="p-2 text-gray-400 hover:text-rose-400 transition-colors relative"
            id="nav-wishlist"
          >
            <Heart size={20} />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white border border-cyber-dark">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Shopping Cart Button */}
          <button 
            onClick={onOpenCart}
            title="Shopping Cart"
            className="p-2 text-gray-400 hover:text-purple-400 transition-colors relative bg-cyan-500/5 hover:bg-cyan-500/10 rounded-lg border border-cyan-500/10"
            id="nav-cart"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-400 to-purple-500 text-[10px] font-bold text-black border border-cyber-dark shadow-[0_0_8px_rgba(0,240,255,0.5)] animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* User Profile Tag and Admin Quick Switch */}
          <div className="hidden md:flex items-center gap-2 pl-2 border-l border-gray-800">
            <div className="flex items-center gap-1.5 text-gray-300">
              <User size={16} className="text-cyan-500" />
              <div className="flex flex-col text-left">
                <span className="text-[10px] text-gray-500 leading-none">Access Level</span>
                <span className="text-[11px] font-mono leading-tight max-w-[120px] truncate" title={userEmail}>
                  {userEmail.split('@')[0]}
                </span>
              </div>
            </div>
          </div>

          {/* Portal Switch Button */}
          <button
            onClick={() => setIsAdmin(!isAdmin)}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-mono font-bold transition-all ${
              isAdmin 
                ? "bg-purple-600/30 text-purple-300 border-purple-500/40 hover:bg-purple-600/40 shadow-[0_0_10px_rgba(189,0,255,0.2)]" 
                : "bg-cyan-500/5 text-cyan-400 border-cyan-500/20 hover:bg-cyan-500/20 shadow-sm"
            }`}
            title="Toggle Admin View Dashboard"
            id="nav-admin-toggle"
          >
            <ShieldAlert size={14} className={isAdmin ? "text-purple-400 animate-spin-slow" : "text-cyan-400"} />
            <span className="hidden sm:inline">{isAdmin ? "Admin Active" : "Admin Panel"}</span>
          </button>
        </div>
      </nav>

      {/* Mobile Nav Links Strip (Lg screen alternative) */}
      <div className="lg:hidden flex w-full justify-around border-t border-cyan-500/5 bg-cyber-dark/40 px-2 py-2 overflow-x-auto text-[11px] font-display">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`px-3 py-1 font-medium whitespace-nowrap rounded-md relative ${
              currentView === item.id 
                ? "text-cyan-400 bg-cyan-500/10" 
                : "text-gray-400"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
}
