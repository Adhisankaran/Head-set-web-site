import { useState } from 'react';
import { ShieldCheck, Heart, Share2, ZoomIn, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div id="product-gallery-container" className="flex flex-col md:flex-row gap-4 w-full">
      {/* Thumbnails list on the Left (for md sizes and up) */}
      <div className="hidden md:flex flex-col gap-2.5">
        {images.map((imgSrc, i) => (
          <button
            key={i}
            id={`thumb-btn-${i}`}
            onClick={() => setSelectedIdx(i)}
            className={`w-16 h-16 rounded-md overflow-hidden bg-[#1a1e26] border-2 transition-all p-1 flex items-center justify-center ${
              selectedIdx === i 
                ? 'border-blue-500 scale-105 shadow-md shadow-blue-500/20' 
                : 'border-[#2d3342] hover:border-gray-500'
            }`}
          >
            <img
              src={imgSrc}
              alt={`${productName} thumbnail ${i + 1}`}
              className="w-full h-full object-cover rounded"
              referrerPolicy="no-referrer"
            />
          </button>
        ))}
      </div>

      {/* Main Image View Port */}
      <div className="flex-1 relative bg-[#151922] border border-[#212735] rounded-xl overflow-hidden p-4 flex flex-col items-center justify-center group min-h-[350px] sm:min-h-[450px]">
        {/* Badges Overlay */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 pointer-events-none">
          <div className="bg-[#1e2533]/90 border border-[#2d3548] text-yellow-400 font-bold text-[10px] uppercase px-2.5 py-1 rounded shadow-md tracking-wider flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-ping" />
            OMNIX Assured
          </div>
          <div className="bg-emerald-600/95 text-white font-semibold text-[10px] px-2.5 py-1 rounded shadow-md tracking-wider flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            100% Original
          </div>
        </div>

        {/* Action Buttons Overlay (Wishlist, Share) */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
          <button
            id="wishlist-btn"
            onClick={() => setIsWishlisted(!isWishlisted)}
            className="p-2 rounded-full bg-[#1b2130]/90 backdrop-blur-sm border border-[#2a3249] text-gray-300 hover:text-red-500 hover:bg-neutral-800/80 transition-all shadow-md"
            title="Wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
          </button>
          <button
            id="share-btn"
            className="p-2 rounded-full bg-[#1b2130]/90 backdrop-blur-sm border border-[#2a3249] text-gray-300 hover:text-white hover:bg-neutral-800/80 transition-all shadow-md"
            title="Share Product"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        {/* Main Interactive Product Image */}
        <div 
          className="relative w-full h-80 sm:h-96 flex items-center justify-center cursor-zoom-in overflow-hidden"
          onClick={() => setIsZoomed(!isZoomed)}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={selectedIdx}
              src={images[selectedIdx]}
              alt={productName}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className={`max-w-full max-h-full object-contain rounded-lg transition-transform duration-500 ${
                isZoomed ? 'scale-150 cursor-zoom-out' : 'group-hover:scale-105'
              }`}
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
        </div>

        {/* Visual Cue or Tooltip */}
        <div className="mt-4 flex items-center gap-1.5 text-xs text-gray-400 select-none">
          <ZoomIn className="w-3.5 h-3.5" />
          <span>Click on the image to {isZoomed ? 'zoom out' : 'zoom in'} for microscopic detail</span>
        </div>

        {/* Thumbnails inside Main container for Mobile view only */}
        <div className="flex md:hidden gap-2 mt-4 overflow-x-auto w-full pb-1 justify-center">
          {images.map((imgSrc, i) => (
            <button
              key={i}
              id={`thumb-mobile-btn-${i}`}
              onClick={() => setSelectedIdx(i)}
              className={`w-12 h-12 flex-shrink-0 rounded-md overflow-hidden bg-[#1c212b] border-2 transition-all p-0.5 ${
                selectedIdx === i ? 'border-blue-500 scale-105' : 'border-[#2d3342]'
              }`}
            >
              <img
                src={imgSrc}
                alt={`${productName} thumbnail mobile ${i + 1}`}
                className="w-full h-full object-cover rounded"
                referrerPolicy="no-referrer"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
