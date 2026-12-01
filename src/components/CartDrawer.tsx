import React, { useState } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, Send, MapPin, Utensils, Package, Bike, Sparkles } from "lucide-react";
import { CartItem } from "../types";
import { OUTLETS } from "../data/restaurantData";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  selectedBranchId: string;
  onSelectBranch: (id: string) => void;
  onSuccessToast?: (msg: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  selectedBranchId,
  onSelectBranch,
  onSuccessToast,
}) => {
  const [orderType, setOrderType] = useState<"parcel" | "dine_in" | "delivery">("parcel");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  if (!isOpen) return null;

  const currentOutlet = OUTLETS.find((o) => o.id === selectedBranchId) || OUTLETS[0];

  const subtotal = items.reduce((sum, item) => sum + item.item.price * item.quantity, 0);
  const packagingFee = orderType === "parcel" ? 20 : 0;
  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + packagingFee + gst;
  const totalItemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleWhatsAppOrder = () => {
    if (items.length === 0) return;

    let orderListText = "";
    items.forEach((ci, idx) => {
      orderListText += `${idx + 1}. *${ci.item.name}* (${ci.item.gujName}) x ${ci.quantity} = ₹${ci.item.price * ci.quantity}%0A`;
    });

    const orderTypeName =
      orderType === "parcel"
        ? "Hot Parcel Takeaway (ગરમાગરમ પાર્સલ)"
        : orderType === "dine_in"
        ? "Dine-In Table Order (રેસ્ટોરન્ટ જમવા માટે)"
        : "Home Delivery (હોમ ડિલિવરી)";

    const message =
      `*નમસ્તે જલારામ કાઠીયાવાડી ઢાબા - નવો ઓર્ડર*%0A` +
      `--------------------------------%0A` +
      `*શાખા:* ${currentOutlet.name}%0A` +
      `*ઓર્ડર પ્રકાર:* ${orderTypeName}%0A` +
      (customerName ? `*ગ્રાહક:* ${customerName} (${customerPhone || "N/A"})%0A` : "") +
      `--------------------------------%0A` +
      `*વાનગીઓની યાદી:*%0A` +
      orderListText +
      `--------------------------------%0A` +
      `*સબટોટલ:* ₹${subtotal}%0A` +
      (packagingFee > 0 ? `*પેકિંગ ચાર્જ:* ₹${packagingFee}%0A` : "") +
      `*જીએસટી (5%):* ₹${gst}%0A` +
      `*કુલ રકમ (Total):* ₹${grandTotal}%0A` +
      (specialInstructions ? `*ખાસ સૂચના:* ${specialInstructions}%0A` : "") +
      `--------------------------------%0A` +
      `૧૦૦% શુદ્ધ સીંગતેલ અને મિનરલ વોટર ભોજન ગેરંટી. કૃપા કરીને ઓર્ડર કન્ફર્મ કરશો.`;

    const cleanPhone = currentOutlet.phone.replace(/[^0-9]/g, "");
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, "_blank");

    if (onSuccessToast) {
      onSuccessToast("ઓર્ડર વિગતો WhatsApp પર મોકલાઈ ગઈ છે!");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md bg-stone-900 border-l border-amber-500/30 text-stone-100 flex flex-col h-full shadow-2xl animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-800 bg-stone-950/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg text-amber-200">
                Your Order Thali ({totalItemCount})
              </h3>
              <p className="text-[11px] text-stone-400">જલારામ કાઠીયાવાડી ઢાબા ઓર્ડર</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                onClick={onClearCart}
                className="text-stone-400 hover:text-red-400 text-xs px-2 py-1 rounded transition flex items-center gap-1 cursor-pointer"
                title="Clear all items"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-white rounded-full bg-stone-800 hover:bg-stone-700 transition cursor-pointer"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Outlet Switcher Strip */}
        <div className="p-3 bg-amber-950/40 border-b border-stone-800 text-xs">
          <label className="block text-amber-400 text-[11px] font-semibold mb-1 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>Select Dhaba Outlet for Pickup / Dine:</span>
          </label>
          <select
            value={selectedBranchId}
            onChange={(e) => onSelectBranch(e.target.value)}
            className="w-full bg-stone-800 border border-stone-700 rounded-lg px-2.5 py-1.5 text-stone-100 text-xs focus:outline-none focus:border-amber-400"
          >
            {OUTLETS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.name} {o.isMain ? "(Flagship)" : ""}
              </option>
            ))}
          </select>
        </div>

        {/* Order Type Selector */}
        <div className="p-3 bg-stone-900 border-b border-stone-800">
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-stone-950 rounded-xl">
            <button
              type="button"
              onClick={() => setOrderType("parcel")}
              className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                orderType === "parcel"
                  ? "bg-amber-600 text-stone-950 shadow"
                  : "text-stone-400 hover:text-stone-200"
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>Parcel</span>
            </button>

            <button
              type="button"
              onClick={() => setOrderType("dine_in")}
              className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                orderType === "dine_in"
                  ? "bg-amber-600 text-stone-950 shadow"
                  : "text-stone-400 hover:text-stone-200"
              }`}
            >
              <Utensils className="w-3.5 h-3.5" />
              <span>Dine-In</span>
            </button>

            <button
              type="button"
              onClick={() => setOrderType("delivery")}
              className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                orderType === "delivery"
                  ? "bg-amber-600 text-stone-950 shadow"
                  : "text-stone-400 hover:text-stone-200"
              }`}
            >
              <Bike className="w-3.5 h-3.5" />
              <span>Delivery</span>
            </button>
          </div>
        </div>

        {/* Item List / Empty state */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-stone-400">
              <div className="w-16 h-16 rounded-full bg-stone-800/80 flex items-center justify-center text-amber-500 mb-3">
                <ShoppingBag className="w-8 h-8 opacity-60" />
              </div>
              <p className="text-base font-bold text-stone-200">તમારી થાળી ખાલી છે</p>
              <p className="text-xs text-stone-400 mt-1 max-w-xs">
                Your order cart is empty. Explore our authentic Kathiyawadi dishes and add them here!
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-4 py-2 bg-amber-600/30 hover:bg-amber-600/50 text-amber-300 border border-amber-500/40 rounded-xl text-xs font-semibold transition cursor-pointer"
              >
                Browse Menu (મેનુ જુઓ)
              </button>
            </div>
          ) : (
            items.map((ci) => (
              <div
                key={ci.item.id}
                className="flex items-center gap-3 p-3 rounded-xl bg-stone-800/60 border border-stone-700/80 hover:border-amber-500/40 transition"
              >
                <img
                  src={ci.item.image}
                  alt={ci.item.name}
                  className="w-14 h-14 rounded-lg object-cover shrink-0 bg-stone-900 border border-stone-700"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "assets/kathiyawadi-thali-hero.jpg";
                  }}
                />

                <div className="flex-1 min-w-0">
                  <h4 className="text-xs sm:text-sm font-bold text-amber-200 truncate">
                    {ci.item.name}
                  </h4>
                  <p className="text-[11px] text-amber-400/80 truncate">{ci.item.gujName}</p>
                  <p className="text-xs font-semibold text-white mt-0.5">
                    ₹{ci.item.price * ci.quantity}
                    <span className="text-[10px] text-stone-400 font-normal ml-1">
                      (₹{ci.item.price} each)
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-1.5 bg-stone-900 rounded-lg p-1 border border-stone-700 shrink-0">
                  <button
                    onClick={() => onUpdateQuantity(ci.item.id, -1)}
                    className="w-6 h-6 rounded bg-stone-800 hover:bg-stone-700 flex items-center justify-center text-white transition text-xs cursor-pointer"
                    aria-label="Decrease"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-5 text-center text-xs font-bold text-amber-300">
                    {ci.quantity}
                  </span>
                  <button
                    onClick={() => onUpdateQuantity(ci.item.id, 1)}
                    className="w-6 h-6 rounded bg-stone-800 hover:bg-stone-700 flex items-center justify-center text-white transition text-xs cursor-pointer"
                    aria-label="Increase"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                <button
                  onClick={() => onRemoveItem(ci.item.id)}
                  className="text-stone-500 hover:text-red-400 p-1 transition cursor-pointer"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}

          {items.length > 0 && (
            <div className="space-y-2 pt-2">
              <input
                type="text"
                placeholder="Your Name (તમારું નામ - optional)"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-stone-800 border border-stone-700 rounded-lg px-3 py-1.5 text-stone-100 text-xs focus:outline-none focus:border-amber-400"
              />
              <input
                type="text"
                placeholder="Special notes (e.g. Less spicy, soft rotla, jain prep)"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                className="w-full bg-stone-800 border border-stone-700 rounded-lg px-3 py-1.5 text-stone-100 text-xs focus:outline-none focus:border-amber-400"
              />
            </div>
          )}
        </div>

        {/* Footer Summary & WhatsApp Order Button */}
        {items.length > 0 && (
          <div className="p-4 bg-stone-950 border-t border-stone-800 space-y-3">
            <div className="space-y-1.5 text-xs text-stone-300">
              <div className="flex justify-between">
                <span>Subtotal (વાનગીઓ):</span>
                <span>₹{subtotal}</span>
              </div>
              {packagingFee > 0 && (
                <div className="flex justify-between text-stone-400">
                  <span>Hot Packaging Charge:</span>
                  <span>₹{packagingFee}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-400">
                <span>GST (5%):</span>
                <span>₹{gst}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-amber-300 pt-1 border-t border-stone-800">
                <span>Grand Total (કુલ રકમ):</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            <button
              onClick={handleWhatsAppOrder}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition text-sm cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Order via WhatsApp (વોટ્સએપ ઓર્ડર કરો)</span>
            </button>

            <p className="text-[10px] text-center text-amber-300/80 font-medium">
              ૧૦૦% શુદ્ધ સીંગતેલ અને મિનરલ વોટર ભોજન • Direct WhatsApp to {currentOutlet.name}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
