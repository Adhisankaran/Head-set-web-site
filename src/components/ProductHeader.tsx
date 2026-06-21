import { Star, Tag, Flame, Clock, RefreshCw, Truck, ShieldCheck } from 'lucide-react';
import { useState, FormEvent } from 'react';

interface ProductHeaderProps {
  brand: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice: number;
}

export default function ProductHeader({ brand, name, tagline, price, originalPrice }: ProductHeaderProps) {
  const [pincode, setPincode] = useState('');
  const [deliveryMessage, setDeliveryMessage] = useState<string | null>(null);

  const discountPercent = Math.round(((originalPrice - price) / originalPrice) * 100);

  const handlePincodeCheck = (e: FormEvent) => {
    e.preventDefault();
    if (/^\d{6}$/.test(pincode)) {
      // Simulate typical quick delivery for metropolitan cities or 3-4 days
      const days = pincode.startsWith('1') || pincode.startsWith('4') || pincode.startsWith('6') ? 2 : 4;
      setDeliveryMessage(`✓ Delivery by tomorrow or within ${days} days | Free Shipping`);
    } else {
      setDeliveryMessage('⚠ Please enter a valid 6-digit postal code');
    }
  };

  return (
    <div id="product-header" className="flex flex-col gap-3.5 text-white">
      {/* Brand & Badge Row */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold tracking-wide text-blue-400 capitalize bg-blue-950/40 border border-blue-900/60 px-2.5 py-0.5 rounded-full">
          {brand} Original
        </span>
        <span className="text-xs bg-red-950/55 text-red-400 border border-red-900/40 px-2 py-0.5 rounded font-medium flex items-center gap-1">
          <Flame className="w-3.5 h-3.5" /> Best Seller #1
        </span>
      </div>

      {/* Main Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
          {name}
        </h1>
        <p className="text-sm text-gray-400 mt-1 font-medium">{tagline}</p>
      </div>

      {/* Flipkart Style Ratings Panel */}
      <div className="flex items-center gap-2.5 flex-wrap">
        <div className="flex items-center gap-1 bg-[#388e3c] text-white font-bold text-xs px-2 py-0.5 rounded shadow">
          <span>4.8</span>
          <Star className="w-3 h-3 fill-current" />
        </div>
        <span className="text-xs sm:text-sm text-gray-400 hover:underline cursor-pointer font-medium">
          18,655 Ratings & 3,294 Reviews
        </span>
        <span className="text-[#388e3c] text-xs font-semibold select-none border-l border-neutral-700 pl-2.5 flex items-center gap-1">
          <span>Superb Choice</span>
        </span>
      </div>

      <hr className="border-neutral-800" />

      {/* Pricing Module */}
      <div className="flex flex-col gap-1 bg-gradient-to-r from-neutral-900/60 to-transparent p-4 rounded-xl border border-neutral-800/80">
        <div className="text-xs text-yellow-500 font-bold uppercase tracking-wider">Special Pre-Launch Price</div>
        <div className="flex items-baseline gap-3 flex-wrap">
          <span className="text-3xl sm:text-4xl font-extrabold text-white">
            ₹{price.toLocaleString('en-IN')}
          </span>
          <span className="text-base text-gray-400 line-through">
            ₹{originalPrice.toLocaleString('en-IN')}
          </span>
          <span className="text-sm sm:text-base text-emerald-400 font-bold">
            {discountPercent}% Off
          </span>
        </div>
        <div className="text-xs text-emerald-400 font-medium flex items-center gap-1 mt-1">
          <span>✓ Instant cash savings of ₹{(originalPrice - price).toLocaleString('en-IN')}!</span>
        </div>
        <div className="text-xs text-gray-400 mt-0.5">Inclusive of all local goods & service taxes (GST)</div>
      </div>

      {/* Offers List (Flipkart Style Cards) */}
      <div id="product-offers" className="flex flex-col gap-2">
        <span className="text-sm font-bold text-gray-200">Available Promotions & Offers</span>
        
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="flex items-start gap-2 bg-[#171a22] border border-[#232936] p-2.5 rounded-lg">
            <Tag className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs">
              <strong className="text-neutral-200">Bank Offer</strong> Extra ₹100 Off on your first checkout using Cash on Delivery.
            </div>
          </div>

          <div className="flex items-start gap-2 bg-[#171a22] border border-[#232936] p-2.5 rounded-lg">
            <Tag className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs">
              <strong className="text-neutral-200">Freebie Deal</strong> Get OMNIX Premium Carry Bag free with your order.
            </div>
          </div>
        </div>
      </div>

      <hr className="border-neutral-800" />

      {/* Highlights checklist from the Poster */}
      <div className="flex flex-col gap-2">
        <span className="text-sm font-bold text-gray-200">Ultra-Premium Highlights</span>
        <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-gray-300">
          <div className="flex items-center gap-2">
            <span className="bullet w-1.5 h-1.5 rounded-full bg-blue-500" />
            <span>🔋 Up to 120H Playback Backup</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bullet w-1.5 h-1.5 rounded-full bg-blue-500" />
            <span>⚡ 10 Min Charge = 10H+ Music</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bullet w-1.5 h-1.5 rounded-full bg-blue-500" />
            <span>🎚 3 Sound Optimizer EQ Modes</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bullet w-1.5 h-1.5 rounded-full bg-blue-500" />
            <span>📱 Dual Device Bluetooth Pairing</span>
          </div>
          <div className="flex items-center gap-2 col-span-2">
            <span className="bullet w-1.5 h-1.5 rounded-full bg-blue-500" />
            <span>🎧 Adaptive ENC (Environmental Noise Cancellation)</span>
          </div>
        </div>
      </div>

      <hr className="border-neutral-800" />

      {/* Pincode & Delivery Checker */}
      <div className="flex flex-col gap-2">
        <span className="text-sm font-bold text-gray-200 flex items-center gap-1.5">
          <Truck className="w-4 h-4 text-blue-400" />
          <span>Check Delivery Availability</span>
        </span>
        <form onSubmit={handlePincodeCheck} className="flex gap-2 max-w-sm">
          <input
            type="text"
            value={pincode}
            onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="Enter 6-digit standard pincode"
            className="flex-1 bg-[#191d26] border border-[#2d3445] text-white text-xs px-3 py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs px-4 py-2 rounded-lg transition-colors"
          >
            Check
          </button>
        </form>
        {deliveryMessage && (
          <p className="text-xs font-semibold text-gray-300 mt-0.5 bg-neutral-900/40 p-2 border border-neutral-800 rounded">
            {deliveryMessage}
          </p>
        )}
      </div>

      <hr className="border-neutral-800" />

      {/* Trust Badges */}
      <div className="grid grid-cols-3 gap-2 bg-[#13161c] p-3 rounded-lg border border-neutral-800/50 text-center text-[10px] text-gray-400">
        <div className="flex flex-col items-center gap-1 border-r border-neutral-800">
          <RefreshCw className="w-4 h-4 text-blue-400" />
          <span>7 Days Replacement</span>
        </div>
        <div className="flex flex-col items-center gap-1 border-r border-neutral-800">
          <ShieldCheck className="w-4 h-4 text-blue-400" />
          <span>1 Year OMNIX Warranty</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Truck className="w-4 h-4 text-blue-400" />
          <span>Free Express Delivery</span>
        </div>
      </div>
    </div>
  );
}
