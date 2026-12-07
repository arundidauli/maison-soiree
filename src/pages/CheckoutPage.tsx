import {
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useStore } from '../context/StoreContext';
import { buildRazorpayOrderPayload } from '../services/checkout';
import type { CustomerDetails, OrderPayload, PaymentMethod } from '../types/store';
import { formatINR, isValidIndianPhone, isValidIndianPincode } from '../utils/format';

export function CheckoutPage() {
  const { cart, appliedCoupon, bagTotals, clearCart, navigateTo, showToast } = useStore();

  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'Maharashtra',
    pincode: '',
    deliveryNote: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('razorpay_upi');
  const [validationError, setValidationError] = useState('');
  const [orderSubmitted, setOrderSubmitted] = useState<OrderPayload | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();

    if (!isValidIndianPhone(customer.phone)) {
      setValidationError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!isValidIndianPincode(customer.pincode)) {
      setValidationError('Please enter a valid 6-digit Indian PIN code.');
      return;
    }

    setValidationError('');
    const payload = buildRazorpayOrderPayload({
      cart,
      coupon: appliedCoupon,
      customer,
      paymentMethod,
    });

    console.info('[Maison Soirée Razorpay-Ready Order Payload]:', payload);
    setOrderSubmitted(payload);
    clearCart();
    showToast('Order draft recorded', `Reference ${payload.orderId}`);
  };

  if (orderSubmitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center animate-fade-in">
        <div className="bg-white border border-[#DFD5C7] p-8 sm:p-12 space-y-6 shadow-sm">
          <CheckCircle2 className="w-12 h-12 text-[#5A1E2B] mx-auto stroke-[1.4]" />
          <p className="text-xs uppercase tracking-[0.24em] text-[#5A1E2B]">
            Order Request Recorded
          </p>
          <h1 className="font-serif-editorial text-4xl text-[#1E1C1A]">
            Thank You, {orderSubmitted.customer.fullName}
          </h1>
          <p className="text-sm text-[#6B645C] leading-relaxed">
            Your order reference is{' '}
            <strong className="text-[#1E1C1A]">{orderSubmitted.orderId}</strong>. In production,
            this step opens the encrypted Razorpay checkout modal for{' '}
            <strong className="text-[#1E1C1A]">{formatINR(orderSubmitted.totalAmount)}</strong>. No
            live payment has been charged in this preview storefront.
          </p>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(orderSubmitted.orderId);
                setCopiedId(true);
                window.setTimeout(() => setCopiedId(false), 2000);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#DFD5C7] hover:border-[#1E1C1A] text-xs uppercase tracking-[0.14em] text-[#1E1C1A] cursor-pointer"
            >
              {copiedId ? <Check className="w-3.5 h-3.5 text-[#5A1E2B]" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedId ? 'Reference Copied' : 'Copy Order Reference'}
            </button>
          </div>

          <div className="p-4 bg-[#F3ECE1] border border-[#DFD5C7] text-left text-xs text-[#6B645C] space-y-1.5">
            <p>
              <strong className="text-[#1E1C1A]">Packaging Mode:</strong> Plain, unbranded outer
              carton
            </p>
            <p>
              <strong className="text-[#1E1C1A]">Delivery Address:</strong>{' '}
              {orderSubmitted.customer.address}, {orderSubmitted.customer.city} —{' '}
              {orderSubmitted.customer.pincode}
            </p>
            {orderSubmitted.couponCode && (
              <p>
                <strong className="text-[#1E1C1A]">Privilege Applied:</strong>{' '}
                {orderSubmitted.couponCode} (-{formatINR(orderSubmitted.discountAmount)})
              </p>
            )}
          </div>
          <button
            onClick={() => navigateTo('home')}
            className="px-8 py-3.5 bg-[#5A1E2B] hover:bg-[#461520] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
          >
            Return to Maison Soirée
          </button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <ShoppingBag className="w-10 h-10 text-[#6B645C]/50 mx-auto mb-4 stroke-[1.2]" />
        <h1 className="font-serif-editorial text-3xl text-[#1E1C1A] mb-3">
          Your shopping bag is empty
        </h1>
        <p className="text-sm text-[#6B645C] mb-8">
          Select a curated Couple Kit or craft your own box before proceeding to discreet checkout.
        </p>
        <button
          onClick={() => navigateTo('couple-kits')}
          className="px-8 py-3.5 bg-[#5A1E2B] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] cursor-pointer"
        >
          Explore Couple Kits
        </button>
      </div>
    );
  }

  return (
    <div className="pb-24">
      <div className="bg-[#F3ECE1] border-b border-[#DFD5C7] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-xs uppercase tracking-[0.24em] text-[#5A1E2B] mb-2">
            Privacy-First Checkout
          </p>
          <h1 className="font-serif-editorial text-4xl text-[#1E1C1A]">Complete Your Order</h1>
        </div>
      </div>

      <form
        onSubmit={handlePlaceOrder}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10"
      >
        {/* Customer & Delivery Details */}
        <div className="lg:col-span-7 space-y-8">
          <div className="bg-white border border-[#DFD5C7] p-6 sm:p-8 space-y-5">
            <h2 className="font-serif-editorial text-2xl text-[#1E1C1A]">
              1. Recipient &amp; Discreet Delivery Details
            </h2>

            {validationError && (
              <div
                role="alert"
                className="p-3 bg-[#5A1E2B]/10 border border-[#5A1E2B]/40 text-xs text-[#5A1E2B]"
              >
                {validationError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#6B645C] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  placeholder="Recipient name on plain parcel"
                  className="w-full px-3.5 py-3 border border-[#DFD5C7] text-sm focus:outline-none focus:border-[#5A1E2B]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#6B645C] mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  placeholder="+91 98204 51190"
                  className="w-full px-3.5 py-3 border border-[#DFD5C7] text-sm focus:outline-none focus:border-[#5A1E2B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.14em] text-[#6B645C] mb-1.5">
                Email Address (For Tracking Updates) *
              </label>
              <input
                type="email"
                required
                value={customer.email}
                onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full px-3.5 py-3 border border-[#DFD5C7] text-sm focus:outline-none focus:border-[#5A1E2B]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.14em] text-[#6B645C] mb-1.5">
                Street Address, Apartment / Villa *
              </label>
              <input
                type="text"
                required
                value={customer.address}
                onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                placeholder="House / Flat No., Building Name, Street"
                className="w-full px-3.5 py-3 border border-[#DFD5C7] text-sm focus:outline-none focus:border-[#5A1E2B]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#6B645C] mb-1.5">
                  City *
                </label>
                <input
                  type="text"
                  required
                  value={customer.city}
                  onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                  placeholder="Mumbai / Bengaluru"
                  className="w-full px-3.5 py-3 border border-[#DFD5C7] text-sm focus:outline-none focus:border-[#5A1E2B]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#6B645C] mb-1.5">
                  State *
                </label>
                <input
                  type="text"
                  required
                  value={customer.state}
                  onChange={(e) => setCustomer({ ...customer, state: e.target.value })}
                  className="w-full px-3.5 py-3 border border-[#DFD5C7] text-sm focus:outline-none focus:border-[#5A1E2B]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#6B645C] mb-1.5">
                  PIN Code *
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={customer.pincode}
                  onChange={(e) => setCustomer({ ...customer, pincode: e.target.value })}
                  placeholder="400001"
                  className="w-full px-3.5 py-3 border border-[#DFD5C7] text-sm focus:outline-none focus:border-[#5A1E2B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.14em] text-[#6B645C] mb-1.5">
                Delivery Preference (Optional)
              </label>
              <input
                type="text"
                value={customer.deliveryNote}
                onChange={(e) => setCustomer({ ...customer, deliveryNote: e.target.value })}
                placeholder="e.g., Hand directly to recipient, do not leave at reception"
                className="w-full px-3.5 py-3 border border-[#DFD5C7] text-sm focus:outline-none focus:border-[#5A1E2B]"
              />
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="bg-white border border-[#DFD5C7] p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-editorial text-2xl text-[#1E1C1A]">2. Payment Method</h2>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#6B645C]">
                Razorpay Ready
              </span>
            </div>

            <div className="space-y-3">
              {[
                {
                  id: 'razorpay_upi' as const,
                  title: 'UPI (GPay, PhonePe, Paytm, BHIM)',
                  desc: 'Instant verification with neutral merchant billing name.',
                  icon: Smartphone,
                },
                {
                  id: 'razorpay_card' as const,
                  title: 'Credit / Debit Card',
                  desc: 'Visa, Mastercard, RuPay & Amex supported via Razorpay.',
                  icon: CreditCard,
                },
                {
                  id: 'razorpay_netbanking' as const,
                  title: 'Net Banking',
                  desc: 'All major Indian banks supported.',
                  icon: Building2,
                },
              ].map((method) => {
                const Icon = method.icon;
                const active = paymentMethod === method.id;
                return (
                  <label
                    key={method.id}
                    className={`flex items-start gap-4 p-4 border cursor-pointer transition-colors ${
                      active ? 'border-[#5A1E2B] bg-[#F3ECE1]/60' : 'border-[#DFD5C7]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={active}
                      onChange={() => setPaymentMethod(method.id)}
                      className="mt-1 accent-[#5A1E2B]"
                    />
                    <Icon className="w-5 h-5 text-[#5A1E2B] mt-0.5 stroke-[1.5]" />
                    <div>
                      <p className="text-sm font-medium text-[#1E1C1A]">{method.title}</p>
                      <p className="text-xs text-[#6B645C] mt-0.5">{method.desc}</p>
                    </div>
                  </label>
                );
              })}
            </div>

            <p className="text-xs text-[#6B645C] bg-[#FAF7F2] p-3 border border-[#DFD5C7]">
              Note: Frontend checkout is configured for Razorpay order creation. Connect your
              backend <code className="text-[#1E1C1A]">/api/razorpay/order</code> endpoint to
              activate live payment capture.
            </p>
          </div>
        </div>

        {/* Right Summary */}
        <div className="lg:col-span-5 bg-[#F3ECE1] border border-[#DFD5C7] p-6 sm:p-8 h-fit space-y-6 lg:sticky lg:top-28">
          <h2 className="font-serif-editorial text-2xl text-[#1E1C1A] pb-3 border-b border-[#DFD5C7]">
            Your Order ({cart.reduce((a, b) => a + b.quantity, 0)} items)
          </h2>

          <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div key={item.cartKey} className="flex justify-between gap-3 text-xs">
                <div>
                  <p className="font-medium text-[#1E1C1A]">
                    {item.name} × {item.quantity}
                  </p>
                  <p className="text-[#6B645C]">
                    {[item.color, item.size].filter(Boolean).join(' • ')}
                  </p>
                </div>
                <span className="font-medium text-[#1E1C1A] flex-shrink-0">
                  {formatINR(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#DFD5C7] space-y-2 text-sm">
            <div className="flex justify-between text-[#6B645C]">
              <span>Subtotal</span>
              <span>{formatINR(bagTotals.subtotal)}</span>
            </div>
            {appliedCoupon && (
              <div className="flex justify-between text-[#5A1E2B]">
                <span>Privilege ({appliedCoupon.code})</span>
                <span>-{formatINR(bagTotals.discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#6B645C]">
              <span>Discreet Outer Packaging</span>
              <span>Included</span>
            </div>
            <div className="flex justify-between text-[#6B645C]">
              <span>Shipping</span>
              <span>
                {bagTotals.deliveryCharge === 0
                  ? 'Complimentary'
                  : formatINR(bagTotals.deliveryCharge)}
              </span>
            </div>
            <div className="flex justify-between items-baseline pt-3 border-t border-[#DFD5C7]">
              <span className="text-xs uppercase tracking-[0.18em] font-medium">Total Payable</span>
              <span className="font-serif-editorial text-3xl text-[#1E1C1A]">
                {formatINR(bagTotals.finalTotal)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[#5A1E2B] hover:bg-[#461520] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
          >
            Confirm Order — {formatINR(bagTotals.finalTotal)}
          </button>
        </div>
      </form>
    </div>
  );
}
