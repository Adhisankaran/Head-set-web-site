import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Battery, 
  Bluetooth, 
  Zap, 
  Sliders, 
  Volume2, 
  ShieldAlert, 
  Award,
  ThumbsUp,
  Mail,
  Instagram,
  ShoppingBag,
  ArrowRight,
  MessageSquare,
  Gift,
  HelpCircle,
  CheckCircle2
} from 'lucide-react';

import FlipkartNavbar from './components/FlipkartNavbar';
import ProductGallery from './components/ProductGallery';
import ProductHeader from './components/ProductHeader';
import ProductSpecs from './components/ProductSpecs';
import CheckoutForm from './components/CheckoutForm';
import ReviewsSection from './components/ReviewsSection';
import { Product, CheckoutInput, Review } from './types';

// Image paths matching generated files
const HEADPHONES_IMG = '/src/assets/images/omnix_headphones_1782033059668.jpg';
const COMPACT_FOLDED_IMG = '/src/assets/images/headphones_folded_1782033105035.jpg';
const LOGO_IMG = '/src/assets/images/omnix_logo_1782033077161.jpg';

const demoProduct: Product = {
  id: 'omnix-soundfocus-120h',
  name: 'OMNIX SoundFocus 120H',
  brand: 'omnix',
  tagline: 'Your Sound. Your Campus. Your Focus. Built for university life with up to 120H playback backup.',
  price: 1000,
  originalPrice: 3999,
  rating: 4.8,
  reviewCount: 3294,
  images: [HEADPHONES_IMG, COMPACT_FOLDED_IMG],
  features: [
    'Battery Life: Massive 120 Hours backup playback',
    'Rapid Charge: 10 mins charge delivers over 10 hours of active audio',
    'Acoustic Drivers: 40mm tuned titanium dynamic drivers with punchy deep bass',
    'Dual Pairing: Multiple Bluetooth 5.3 connection logic',
    '3 EQ Tuning Modes: Studio modes (Bass Boost, Vocal Clarity, Balanced Acoustic)',
    'Build & Ergonomics: Ultra-lightweight 195g design with pressure-free protein earcups'
  ],
  specifications: [
    {
      category: 'General Details',
      details: [
        { name: 'Model Name', value: 'SoundFocus 120H' },
        { name: 'Color', value: 'Matte Charcoal Black' },
        { name: 'Form Factor', value: 'Over Ear' },
        { name: 'Connectivity Technology', value: 'Wireless Bluetooth v5.3' },
        { name: 'Sweat & Water Proof', value: 'Yes, IPX4 Rated' }
      ]
    },
    {
      category: 'Audio Specifications',
      details: [
        { name: 'Driver Diameter', value: '40 mm tuned titanium' },
        { name: 'Frequency Range', value: '20 Hz - 20000 Hz' },
        { name: 'Sound Equalizer Modes', value: '3 Active EQ (Bass Boost, Balanced, Vocal)' },
        { name: 'Microphone ENC', value: 'Yes, quad microphones with environmental noise canceling' }
      ]
    },
    {
      category: 'Battery & Charger',
      details: [
        { name: 'Battery Back-up Capacity', value: 'Up to 120 Hours' },
        { name: 'Recharging Standard', value: 'USB Type-C Fast Charge' },
        { name: 'Extremely Fast Charge', value: '10 mins of custom charge = 10+ hours output' },
        { name: 'Charging Duration', value: 'Approx. 1.5 Hours for full charge' }
      ]
    }
  ]
};

const demoReviews: Review[] = [
  {
    id: 'rev-01',
    userName: 'Karthik Raja',
    rating: 5,
    title: 'Monstrous battery life! Unbelievable base',
    comment: 'Absolutely spectacular! I haven’t charged this headset since it arrived 6 days ago. The sound separation in library sessions is awesome, and the cushions are very comfortable (doesn’t hurt my ears at all). For just ₹1000, OMNIX is offering custom high-end specs. Highly recommended!',
    date: '12th June, 2026',
    verifiedPurchase: true
  },
  {
    id: 'rev-02',
    userName: 'Neha S.',
    rating: 5,
    title: 'Highly Portable. Great for University lectures',
    comment: 'I love how neat it folds up. It occupies very little workspace in my campus backpack. The rapid charge is real—just plugged in for a short 10 minutes, and it went back to full sound capacity. Plus, Cash on Delivery was very fast, and it arrived in 1 day!',
    date: '18th June, 2026',
    verifiedPurchase: true
  },
  {
    id: 'rev-03',
    userName: 'Mohammed Arshad',
    rating: 5,
    title: 'Dual connection switcher works perfectly',
    comment: 'Excellent sound stage. Connecting simultaneously to my Macbook Pro for coding classes and my phone for active WhatsApp calls works smoothly without any drop of connection. 3 EQ tuning modes is a very pro touch.',
    date: '19th June, 2026',
    verifiedPurchase: true
  }
];

export default function App() {
  const [orderSuccess, setOrderSuccess] = useState<CheckoutInput | null>(null);
  const checkoutSectionRef = useRef<HTMLDivElement>(null);

  const scrollToCheckout = () => {
    checkoutSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCheckoutSuccess = (data: CheckoutInput) => {
    setOrderSuccess(data);
  };

  const handleResetOrder = () => {
    setOrderSuccess(null);
  };

  return (
    <div id="omnix-app" className="min-h-screen bg-[#090b0e] text-gray-200 font-sans flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Navbar segment */}
      <FlipkartNavbar 
        brandName="omnix" 
        logoSrc={LOGO_IMG} 
        onCartClick={scrollToCheckout} 
      />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-8">
        
        {/* Promotional Banner Info Bubble */}
        <div className="bg-indigo-950/40 border border-indigo-900/60 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left shadow-lg">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-lg hidden sm:block">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">OMNIX Special Pre-Launch Campaign 🎉</h4>
              <p className="text-xs text-gray-400 mt-0.5">Order SoundFocus 120H today to grab original pre-launch pricing of ₹1,000 (Flat 75% OFF!).</p>
            </div>
          </div>
          <button 
            onClick={scrollToCheckout}
            className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2 px-4 rounded-lg flex items-center gap-1 transition-colors"
          >
            <span>Lock Price Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Product Details Columns (Flipkart Layout inspired) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Product Showcase Images */}
          <div className="lg:col-span-5 lg:sticky lg:top-20 flex flex-col gap-4">
            <ProductGallery 
              images={demoProduct.images} 
              productName={demoProduct.name} 
            />

            {/* Quick Action buttons below gallery */}
            <div className="grid grid-cols-2 gap-3.5 mt-2">
              <button
                id="quick-cod-btn"
                onClick={scrollToCheckout}
                className="bg-[#FF9F00] hover:bg-[#ffa81e] text-neutral-900 font-extrabold py-3.5 px-6 rounded-lg text-xs md:text-sm shadow-lg flex items-center justify-center gap-2 uppercase tracking-wider transition-transform active:scale-95"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Verify Pin Code</span>
              </button>
              <button
                id="quick-buynow-btn"
                onClick={scrollToCheckout}
                className="bg-[#FB641B] hover:bg-[#ff7530] text-white font-extrabold py-3.5 px-6 rounded-lg text-xs md:text-sm shadow-xl flex items-center justify-center gap-2 uppercase tracking-wider transition-transform active:scale-95 animate-pulse"
              >
                <span>Instant Buy Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Title, Ratings, Pricing, Offers & Specs */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Headers and Rating Card */}
            <ProductHeader 
              brand={demoProduct.brand}
              name={demoProduct.name}
              tagline={demoProduct.tagline}
              price={demoProduct.price}
              originalPrice={demoProduct.originalPrice}
            />

            {/* Collapsible Tech Specifications */}
            <ProductSpecs specifications={demoProduct.specifications} />
          </div>

        </div>

        {/* Brand Core Value Propositions (Grid layout matching user's advertisement image specs) */}
        <div id="omnix-propositions" className="bg-[#10141f] border border-[#212735] rounded-xl p-6 sm:p-8 flex flex-col gap-6">
          <div className="text-center">
            <span className="text-xs font-bold text-blue-400 bg-blue-950/50 border border-blue-900/60 px-3 py-1 rounded-full uppercase tracking-wider">Specs Highlight</span>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-2.5">
              The Perfect Headphones For University & Life
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-xl mx-auto">
              Engineered with durable aerospace hinges, lightweight 195g pressure-free headband, and sound tuning engineered to enhance focus.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-2">
            
            <div className="bg-[#161a26]/70 border border-[#232938] p-5 rounded-xl hover:border-blue-500/45 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center mb-3.5">
                <Battery className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white">UP TO 120H* BACKUP</h4>
              <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">
                Enjoy study weeks, multi-day campus activities, or cross-country road trips without carrying annoying tangle cables.
              </p>
            </div>

            <div className="bg-[#161a26]/70 border border-[#232938] p-5 rounded-xl hover:border-blue-500/45 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center mb-3.5">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white">RAPID CHARGING</h4>
              <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">
                Running low before a zoom session? Plug with Type-C for just 10 quick minutes to secure over 10 hours of premium playback.
              </p>
            </div>

            <div className="bg-[#161a26]/70 border border-[#232938] p-5 rounded-xl hover:border-blue-500/45 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center mb-3.5">
                <Sliders className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white">3 MULTIPLE EQ MODES</h4>
              <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">
                Single-tap toggle switch to transition between cinematic Deep Bass Boost, Balanced Vocals, and Studio Flat modes.
              </p>
            </div>

            <div className="bg-[#161a26]/70 border border-[#232938] p-5 rounded-xl hover:border-blue-500/45 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center mb-3.5">
                <Bluetooth className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white">DUAL PAIRING LOGIC</h4>
              <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">
                Simultaneously syncs with your PC/Tablet and smartphone so high-fidelity audio streams intelligently instantly.
              </p>
            </div>

          </div>
        </div>

        {/* Checkout Form Anchor & Success Alert Handling */}
        <div ref={checkoutSectionRef} id="checkout-section-anchor" className="scroll-mt-20">
          <AnimatePresence mode="wait">
            {!orderSuccess ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <CheckoutForm 
                  product={demoProduct} 
                  onSuccess={handleCheckoutSuccess} 
                />
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="bg-emerald-950/20 border-2 border-emerald-500/80 rounded-xl p-6 text-center flex flex-col items-center justify-center gap-4 shadow-xl"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 animate-bounce" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Your OMNIX Order has been Initiated! 🚀</h3>
                  <p className="text-sm text-gray-300 mt-2 max-w-lg mx-auto">
                    We have compiled your shipping detail payload and successfully launched the WhatsApp messenger window.
                  </p>
                  <p className="text-xs text-gray-400 mt-1 max-w-md mx-auto">
                    Please make sure to press "Send" in WhatsApp onto <span className="font-bold text-neutral-200">9895537813</span>. Our logistics manager Rahul will instantly approve your package request!
                  </p>
                </div>

                {/* Display Summarized Form details */}
                <div className="bg-[#121620] border border-[#2a3044] p-4 rounded-lg w-full max-w-md text-left text-xs text-gray-300 flex flex-col gap-2 shadow-inner">
                  <div className="font-bold text-blue-400 border-b border-[#2d3244] pb-1 uppercase tracking-wider text-[10px]">
                    Summary Invoice Data
                  </div>
                  <div><strong className="text-neutral-200">Name:</strong> {orderSuccess.name}</div>
                  <div><strong className="text-neutral-200">Phone:</strong> {orderSuccess.phone}</div>
                  <div><strong className="text-neutral-200">Carrier Address:</strong> {orderSuccess.address}</div>
                  <div><strong className="text-neutral-200">Order Method:</strong> Cash on Delivery (COD)</div>
                  <div><strong className="text-neutral-200">Pending Amount:</strong> ₹{demoProduct.price}</div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      // Re-open whatsapp flow
                      const emojiCart = '🛒';
                      const emojiBox = '📦';
                      const emojiMoney = '💵';
                      const emojiUser = '👤';
                      const emojiPhone = '📞';
                      const emojiPin = '📍';
                      const emojiTruck = '🚚';
                      const emojiPulse = '⚡';

                      const textMsg = 
`${emojiCart} *NEW OMNIX GADGETS ORDER*
---------------------------------------
${emojiBox} *Product:* ${demoProduct.name}
${emojiPulse} *Tagline:* ${demoProduct.tagline}
🔢 *Quantity:* 1 Unit
${emojiMoney} *Price per unit:* ₹${demoProduct.price}
💰 *Total Bill Amount:* ₹1000 (INR)

${emojiUser} *CUSTOMER DETAILS:*
---------------------------------------
📝 *Name:* ${orderSuccess.name}
${emojiPhone} *Mobile Phone:* ${orderSuccess.phone}
${emojiPin} *Shipping Address:* ${orderSuccess.address}

${emojiTruck} *Payment Mode:* Cash on Delivery (COD) Verified
---------------------------------------
Please approve my order. I would love to receive my OMNIX headphones soon!`;

                      window.open(`https://wa.me/919895537813?text=${encodeURIComponent(textMsg)}`, '_blank');
                    }}
                    className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2.5 px-5 rounded-lg transition-colors flex items-center justify-center gap-1"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Resend via WhatsApp</span>
                  </button>
                  <button
                    onClick={handleResetOrder}
                    className="bg-[#202530] text-gray-300 hover:bg-[#2c3345] font-bold text-xs py-2.5 px-5 rounded-lg transition-all border border-[#2f3547]"
                  >
                    Order Another Unit
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Customer Reviews Rating Column */}
        <ReviewsSection reviews={demoReviews} />

        {/* Frequently Asked Questions */}
        <div id="product-faq-grid" className="bg-[#121620] border border-[#232938] rounded-xl p-5 flex flex-col gap-4">
          <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-yellow-500" />
            <span>Frequently Answered Questions FAQ</span>
          </h3>
          <div className="grid gap-3.5 sm:grid-cols-2 text-xs text-gray-300">
            <div className="bg-[#1a1f2d]/50 p-3 rounded-lg border border-neutral-800/40">
              <strong className="text-blue-400 block mb-1">Q: Are there any online transaction costs?</strong>
              <span>A: Absolutely None. You only pay the exact price of ₹1000 in cash when the delivery agent delivers the product to your door.</span>
            </div>
            <div className="bg-[#1a1f2d]/50 p-3 rounded-lg border border-neutral-800/40">
              <strong className="text-blue-400 block mb-1">Q: How does the free warranty activate?</strong>
              <span>A: Since the order is sent to your registered WhatsApp number, your chat conversation acts as your digital official invoice! Your 1-Year OMNIX warranty begins on delivery.</span>
            </div>
          </div>
        </div>

      </main>

      {/* Safety Compliance & Warning Footer */}
      <footer id="omnix-footer" className="bg-[#0b0d12] border-t border-[#1a202d] py-10 mt-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col gap-6 text-center items-center">
          
          {/* Logo & Slogan */}
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2">
              <img 
                src={LOGO_IMG} 
                alt="Omnix Footer logo" 
                className="w-6 h-6 object-contain rounded"
                referrerPolicy="no-referrer"
              />
              <span className="text-base font-black tracking-widest text-[#eceff4]">OMNIX GADGETS</span>
            </div>
            <p className="text-[10px] text-gray-500 mt-1 max-w-sm">
              Crafting premium audio gear and high performance consumer electronics, styled for modern lifestyle.
            </p>
          </div>

          <hr className="w-40 border-neutral-800" />

          {/* Socials / Links */}
          <div className="flex items-center gap-5 justify-center">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors" title="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="mailto:support@omnix.com" className="text-gray-500 hover:text-white transition-colors" title="Email Support">
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Warranty Warnings */}
          <div className="flex items-start gap-2 bg-[#171111]/40 border border-[#2d1111]/40 p-4 rounded-lg max-w-2xl text-left">
            <ShieldAlert className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
            <span className="text-[10px] text-gray-400 leading-relaxed">
              <strong>Risk Warning & Anti-fraud Safeguards:</strong> OMNIX does not solicit bank transfers, credit cards details, or OTP requests. Genuine transactions on this web app are processed *exclusively* via our official WhatsApp connection (9895537813) on Cash on Delivery basis. Raise alerts if you receive third-party billing prompts.
            </span>
          </div>

          <p className="text-[10px] text-gray-500">
            © 2026 OMNIX GADGETS Ltd. All rights reserved. Powered by sound. Inspired by Flipkart.
          </p>
        </div>
      </footer>
    </div>
  );
}
