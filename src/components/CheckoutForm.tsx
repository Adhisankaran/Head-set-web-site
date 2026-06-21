import { useState, ChangeEvent, FormEvent } from 'react';
import { ShoppingBag, Truck, CheckCircle2, MessageSquareCode } from 'lucide-react';
import { CheckoutInput, Product } from '../types';

interface CheckoutFormProps {
  product: Product;
  onSuccess: (data: CheckoutInput) => void;
}

export default function CheckoutForm({ product, onSuccess }: CheckoutFormProps) {
  const [formData, setFormData] = useState<CheckoutInput>({
    name: '',
    phone: '',
    address: '',
    paymentMethod: 'cod',
  });
  const [qty, setQty] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const totalAmount = product.price * qty;

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMsg('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Validations
    if (!formData.name.trim()) {
      setErrorMsg(' Please enter your full name');
      return;
    }
    if (!formData.phone.trim() || !/^\d{10}$/.test(formData.phone.replace(/[\s-+]/g, ''))) {
      setErrorMsg(' Please enter a valid 10-digit mobile number');
      return;
    }
    if (!formData.address.trim() || formData.address.trim().length < 10) {
      setErrorMsg(' Please enter a complete shipping address (minimum 10 characters)');
      return;
    }

    setIsSubmitting(true);

    try {
      // Create beautifully structured WhatsApp Message
      const emojiCart = '🛒';
      const emojiBox = '📦';
      const emojiMoney = '💵';
      const emojiUser = '👤';
      const emojiPhone = '📞';
      const emojiPin = '📍';
      const emojiTruck = '🚚';
      const emojiPulse = '⚡';

      const orderDetailsMessage = 
`${emojiCart} *NEW OMNIX GADGETS ORDER*
---------------------------------------
${emojiBox} *Product:* ${product.name}
${emojiPulse} *Tagline:* ${product.tagline}
🔢 *Quantity:* ${qty} Unit(s)
${emojiMoney} *Price per unit:* ₹${product.price}
💰 *Total Bill Amount:* ₹${totalAmount} (INR)

${emojiUser} *CUSTOMER DETAILS:*
---------------------------------------
📝 *Name:* ${formData.name.trim()}
${emojiPhone} *Mobile Phone:* ${formData.phone.trim()}
${emojiPin} *Shipping Address:* ${formData.address.trim()}

${emojiTruck} *Payment Mode:* Cash on Delivery (COD) Verified
---------------------------------------
Please approve my order. I would love to receive my OMNIX headphones soon!`;

      // Standard WhatsApp wa.me API link to India code +91 9895537813
      const whatsappBaseUrl = 'https://wa.me/919895537813';
      const encodedText = encodeURIComponent(orderDetailsMessage);
      const finalWhatsappUrl = `${whatsappBaseUrl}?text=${encodedText}`;

      // Execute redirect safely
      window.open(finalWhatsappUrl, '_blank');
      
      onSuccess(formData);
    } catch (err) {
      console.error('Error initiating WhatsApp redirect', err);
      setErrorMsg('Failed to process. Please check your web browser popup permissions.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="checkout-order-form" className="bg-[#121620] border border-[#232938] rounded-xl overflow-hidden shadow-2xl w-full">
      {/* Banner Header */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-900 px-5 py-4 text-white">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-yellow-300" />
          <span>Complete Your Order (Cash On Delivery)</span>
        </h2>
        <p className="text-xs text-white/80 mt-1">
          No online payment needed! Confirm your order via WhatsApp and pay in cash when the product reaches your doorstep.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4">
        {/* Order Items Summary */}
        <div className="bg-[#191d29] border border-[#2b3347] rounded-lg p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-12 h-16 object-cover rounded bg-neutral-900 border border-neutral-700"
              referrerPolicy="no-referrer"
            />
            <div>
              <h4 className="text-xs font-bold text-white max-w-xs">{product.name}</h4>
              <p className="text-[10px] text-gray-400">Color: Matte Charcoal Black</p>
              <div className="text-xs font-bold text-yellow-400 mt-1">₹{product.price}</div>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-start gap-4 border-t sm:border-t-0 border-[#232938] pt-2 sm:pt-0">
            {/* Quantity Counter */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">Qty:</span>
              <div className="flex items-center bg-[#212735] border border-[#2c3346] rounded overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-2.5 py-1 text-xs text-gray-400 hover:text-white hover:bg-neutral-800 transition-colors"
                >
                  -
                </button>
                <span className="px-2.5 text-xs text-white font-bold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty(qty + 1)}
                  className="px-2.5 py-1 text-xs text-gray-400 hover:text-white hover:bg-neutral-800 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Total display */}
            <div className="text-right">
              <span className="text-[10px] text-gray-400 block p-0">Total Due:</span>
              <span className="text-sm font-extrabold text-[#388e3c]">₹{totalAmount.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        {/* User Input Fields */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-bold text-gray-300 uppercase tracking-wider">
              Your Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Rahul Sharma"
              className="bg-[#171a24] border border-[#2b3347] focus:border-blue-500 focus:outline-none rounded-lg py-2 px-3 text-xs text-white placeholder-gray-500 transition-all"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-bold text-gray-300 uppercase tracking-wider">
              Your Mobile Number <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-bold">
                +91
              </div>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/\D/g, '').slice(0, 10);
                  setFormData((prev) => ({ ...prev, phone: cleaned }));
                  setErrorMsg('');
                }}
                placeholder="10-digit mobile number"
                className="w-full bg-[#171a24] border border-[#2b3347] focus:border-blue-500 focus:outline-none rounded-lg py-2 pl-12 pr-3 text-xs text-white placeholder-gray-500 transition-all tracking-wider"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-bold text-gray-300 uppercase tracking-wider">
              Complete Shipping Address <span className="text-red-500">*</span>
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows={3}
              placeholder="House Number, Flat, Street address, Landmark, City, State, Pincode"
              className="bg-[#171a24] border border-[#2b3347] focus:border-blue-500 focus:outline-none rounded-lg py-2 px-3 text-xs text-white placeholder-gray-500 transition-all"
            />
          </div>
        </div>

        {/* Cash On Delivery Integration Segment */}
        <div className="bg-[#191d29]/40 border border-[#252c3c] rounded-xl p-3.5 flex flex-col gap-2">
          <span className="text-xs font-bold text-gray-300">Choose Payment Method</span>
          <div className="border-2 border-emerald-500/80 bg-emerald-950/20 rounded-lg p-3.5 flex items-center justify-between cursor-pointer">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <div>
                <span className="text-xs font-bold text-white block">Cash on Delivery (COD)</span>
                <span className="text-[10px] text-gray-300 mt-0.5 block">Pay cash in hand when the parcel arrives</span>
              </div>
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
              Free Option
            </div>
          </div>

          <div className="flex items-center gap-1 text-[10px] text-gray-400 mt-1">
            <Truck className="w-4 h-4 text-emerald-500" />
            <span>Fulfilled and dispatched via standard OMNIX Assured super-fast logistics network.</span>
          </div>
        </div>

        {/* Error Feedback */}
        {errorMsg && (
          <div className="text-xs font-semibold text-red-400 bg-red-950/40 border border-red-900/40 p-2.5 rounded-lg">
            {errorMsg}
          </div>
        )}

        {/* Form CTA Button - Flipkart Orange-Red Style */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="relative overflow-hidden w-full bg-[#FB641B] hover:bg-[#ff7530] text-white font-extrabold text-sm py-3.5 px-4 rounded-lg shadow-xl shadow-orange-700/20 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 uppercase tracking-wide group"
        >
          <MessageSquareCode className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span>
            {isSubmitting ? 'Loading WhatsApp Messenger...' : 'Confirm order via WhatsApp'}
          </span>
        </button>

        <p className="text-[10px] text-center text-gray-400">
          This redirects you to WhatsApp configured live line <span className="font-bold text-neutral-200">9895537813</span> to process the transaction instant with real human operators.
        </p>
      </form>
    </div>
  );
}
