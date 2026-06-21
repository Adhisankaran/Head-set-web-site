import { Search, ShoppingCart, User, ChevronDown, Menu } from 'lucide-react';

interface FlipkartNavbarProps {
  onCartClick: () => void;
  brandName: string;
  logoSrc: string;
}

export default function FlipkartNavbar({ onCartClick, brandName, logoSrc }: FlipkartNavbarProps) {
  return (
    <header id="flipkart-navbar" className="sticky top-0 z-50 bg-[#171a21]/95 backdrop-blur-md border-b border-[#282d38] px-4 py-2 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left Side: Brand Logo and Name */}
        <div className="flex items-center gap-3">
          <button id="mobile-menu-btn" className="md:hidden p-1 text-gray-300 hover:text-white" aria-label="Menu">
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex flex-col items-start select-none">
            <div className="flex items-center gap-1.5">
              <img 
                src={logoSrc} 
                alt={`${brandName} Logo`} 
                className="w-7 h-7 object-contain rounded-md border border-neutral-700/50" 
                referrerPolicy="no-referrer"
              />
              <span className="text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
                {brandName.toUpperCase()}
              </span>
            </div>
            <span className="text-[10px] italic text-[#f0f0f0]/60 -mt-0.5 ml-8">
              Explore <span className="text-yellow-400 font-bold">Plus ◆</span>
            </span>
          </div>
        </div>

        {/* Center: Search Bar (Flipkart Style) */}
        <div className="hidden sm:flex flex-1 max-w-lg relative">
          <input
            type="text"
            placeholder="Search for products, brands and more"
            className="w-full bg-[#202530] text-gray-100 placeholder-gray-400 text-sm pl-4 pr-10 py-1.5 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all border border-[#2d3342]"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>

        {/* Right Side: Navigation Buttons */}
        <div className="flex items-center gap-4 sm:gap-6">
          <button id="nav-seller-btn" className="hidden lg:block text-xs font-medium text-gray-300 hover:text-white transition-colors">
            Become a Seller
          </button>

          <div id="nav-dropdown-more" className="hidden md:flex items-center gap-1 text-gray-300 hover:text-white text-sm font-medium cursor-pointer transition-colors">
            <span>More</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </div>

          <button 
            id="nav-profile-btn" 
            className="flex items-center gap-1.5 bg-[#202530] border border-[#2d3342] hover:bg-[#282f3d] px-3.5 py-1.5 rounded-md text-xs font-semibold text-white transition-all shadow-sm"
          >
            <User className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Guest Login</span>
          </button>

          <button 
            id="nav-cart-btn" 
            onClick={onCartClick}
            className="flex items-center gap-1.5 text-gray-200 hover:text-yellow-400 transition-colors relative duration-300 p-2 rounded-full hover:bg-neutral-800/30"
          >
            <div className="relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1.5 -right-1.5 bg-yellow-500 text-neutral-900 font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                1
              </span>
            </div>
            <span className="hidden md:inline text-sm font-semibold select-none">Cart</span>
          </button>
        </div>
      </div>
      
      {/* Mobile Search Bar Expansion */}
      <div className="sm:hidden mt-2 relative">
        <input
          type="text"
          placeholder="Search for products, brands and more"
          className="w-full bg-[#202530] text-gray-100 placeholder-gray-400 text-xs pl-3 pr-9 py-1 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 border border-[#2d3342]"
        />
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
      </div>
    </header>
  );
}
