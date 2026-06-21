import { Star, CheckCircle, ThumbsUp } from 'lucide-react';
import { Review } from '../types';

interface ReviewsSectionProps {
  reviews: Review[];
}

export default function ReviewsSection({ reviews }: ReviewsSectionProps) {
  return (
    <div id="product-reviews-section" className="bg-[#121620] border border-[#232938] rounded-xl overflow-hidden shadow-md w-full">
      {/* Header section */}
      <div className="bg-[#1a1f2c] border-b border-[#232938] px-5 py-4 flex items-center justify-between">
        <h2 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
          <span>Customer Feedback & Stories</span>
        </h2>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
          <CheckCircle className="w-3.5 h-3.5" />
          <span>100% Certified Customers</span>
        </div>
      </div>

      <div className="p-5 flex flex-col gap-4">
        {/* Rating Breakdown Header */}
        <div className="flex flex-col sm:flex-row gap-5 items-center justify-between bg-[#181d28]/65 border border-[#232835]/50 p-4 rounded-lg">
          <div className="text-center sm:text-left flex flex-col items-center sm:items-start">
            <span className="text-xs text-gray-400 font-medium">Aggregate Rating rating</span>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-3xl font-extrabold text-white">4.8</span>
              <div className="flex flex-col items-start">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-[10px] text-gray-400 font-medium mt-0.5">Based on 18,655 users</span>
              </div>
            </div>
          </div>

          <div className="flex-1 max-w-xs w-full flex flex-col gap-1 text-[10px] text-gray-400">
            <div className="flex items-center gap-1.5">
              <span className="w-8">5 Star</span>
              <div className="flex-1 bg-neutral-800 h-1.5 roundedOverflow overflow-hidden">
                <div className="bg-[#388e3c] h-full rounded" style={{ width: '88%' }} />
              </div>
              <span className="w-6 text-right">88%</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-8">4 Star</span>
              <div className="flex-1 bg-neutral-800 h-1.5 roundedOverflow overflow-hidden">
                <div className="bg-[#388e3c] h-full rounded" style={{ width: '9%' }} />
              </div>
              <span className="w-6 text-right">9%</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-8">3 Star</span>
              <div className="flex-1 bg-neutral-800 h-1.5 roundedOverflow overflow-hidden">
                <div className="bg-[#388e3c] h-full rounded" style={{ width: '2%' }} />
              </div>
              <span className="w-6 text-right">2%</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-8">2 Star</span>
              <div className="flex-1 bg-neutral-800 h-1.5 roundedOverflow overflow-hidden">
                <div className="bg-yellow-500 h-full rounded" style={{ width: '0.6%' }} />
              </div>
              <span className="w-6 text-right">0.6%</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-8">1 Star</span>
              <div className="flex-1 bg-neutral-800 h-1.5 roundedOverflow overflow-hidden">
                <div className="bg-red-500 h-full rounded" style={{ width: '0.4%' }} />
              </div>
              <span className="w-6 text-right">0.4%</span>
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="flex flex-col gap-4 mt-1 divide-y divide-[#232938]">
          {reviews.map((rev) => (
            <div key={rev.id} className="pt-4 first:pt-0 flex flex-col gap-1 text-xs">
              {/* Star + Title */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5 bg-[#388e3c] text-white font-bold text-[10px] px-1.5 py-0.2 rounded shadow">
                  <span>{rev.rating}</span>
                  <Star className="w-2.5 h-2.5 fill-current" />
                </div>
                <span className="font-bold text-gray-100">{rev.title}</span>
              </div>

              {/* Comment */}
              <p className="text-gray-300 mt-1 leading-relaxed text-xs">{rev.comment}</p>

              {/* Verified Badge & Customer metadata */}
              <div className="flex items-center justify-between mt-2 text-[10px] text-gray-400">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-semibold text-gray-300">{rev.userName}</span>
                  <span className="w-1 h-1 bg-neutral-700 rounded-full" />
                  <span className="text-gray-400">{rev.date}</span>
                  {rev.verifiedPurchase && (
                    <>
                      <span className="w-1 h-1 bg-neutral-700 rounded-full" />
                      <span className="text-emerald-400 font-semibold flex items-center gap-0.5">
                        <CheckCircle className="w-3 h-3 fill-current text-emerald-900" />
                        <span>Verified Buyer</span>
                      </span>
                    </>
                  )}
                </div>

                <button className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors">
                  <ThumbsUp className="w-3 h-3" />
                  <span>Helpful (42)</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
