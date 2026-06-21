import { useState } from 'react';
import { ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { Product } from '../types';

interface ProductSpecsProps {
  specifications: Product['specifications'];
}

export default function ProductSpecs({ specifications }: ProductSpecsProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div id="product-specs-container" className="bg-[#141720] border border-[#232938] rounded-xl overflow-hidden shadow-lg w-full">
      <button
        id="toggle-specs-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-[#1a1e29] hover:bg-[#202534] transition-colors text-white font-bold text-sm sm:text-base border-b border-[#232938] select-none"
      >
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-blue-400" />
          <span>Detailed Product Specifications</span>
        </div>
        {isOpen ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
      </button>

      {isOpen && (
        <div className="p-4 flex flex-col gap-5 text-xs text-gray-300">
          {specifications.map((cat, i) => (
            <div key={i} className="flex flex-col gap-2">
              <h3 className="font-bold text-blue-400 border-b border-[#212735] pb-1.5 uppercase tracking-wide text-[10px]">
                {cat.category}
              </h3>
              <div className="grid gap-1">
                {cat.details.map((detail, j) => (
                  <div 
                    key={j} 
                    className={`grid grid-cols-3 py-2 px-2.5 rounded hover:bg-neutral-900/30 transition-colors ${
                      j % 2 === 0 ? 'bg-[#181d28]/40' : ''
                    }`}
                  >
                    <span className="text-gray-400 font-medium col-span-1">{detail.name}</span>
                    <span className="text-gray-200 col-span-2 pl-4">{detail.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
