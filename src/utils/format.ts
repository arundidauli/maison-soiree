import {
  AVAILABLE_COUPONS,
  CUSTOM_KIT_DISCOUNT_RATE,
  CUSTOM_KIT_MIN_ITEMS,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_DELIVERY_CHARGE,
} from '../data/catalog';
import type { BagTotals, CartItem, Coupon } from '../types/store';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  return inrFormatter.format(amount);
}

export function resolveCoupon(rawCode: string): Coupon | null {
  const normalized = rawCode.trim().toUpperCase();
  return AVAILABLE_COUPONS[normalized] ?? null;
}

export function calculateBagTotals(cart: CartItem[], coupon: Coupon | null): BagTotals {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = coupon ? Math.round(subtotal * coupon.rate) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const deliveryCharge =
    subtotal === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_CHARGE;
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal);
  const freeShippingProgress = Math.min(
    100,
    Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100),
  );
  const finalTotal = discountedSubtotal + deliveryCharge;

  return {
    subtotal,
    discountAmount,
    deliveryCharge,
    freeShippingRemaining,
    freeShippingProgress,
    finalTotal,
  };
}

export function calculateCustomKitPricing(
  boxPrice: number,
  selectedItemPrices: number[],
  packagingPrice: number,
) {
  const itemsSubtotal =
    boxPrice + selectedItemPrices.reduce((sum, price) => sum + price, 0) + packagingPrice;
  const qualifiesForBundlePrivilege = selectedItemPrices.length >= CUSTOM_KIT_MIN_ITEMS;
  const bundleDiscount = qualifiesForBundlePrivilege
    ? Math.round(itemsSubtotal * CUSTOM_KIT_DISCOUNT_RATE)
    : 0;
  const finalKitTotal = itemsSubtotal - bundleDiscount;

  return {
    itemsSubtotal,
    qualifiesForBundlePrivilege,
    bundleDiscount,
    finalKitTotal,
    remainingForPrivilege: Math.max(0, CUSTOM_KIT_MIN_ITEMS - selectedItemPrices.length),
  };
}

export function isValidIndianPincode(pincode: string): boolean {
  return /^[1-9][0-9]{5}$/.test(pincode.trim());
}

export function isValidIndianPhone(phone: string): boolean {
  const digits = phone.replace(/[\s\-+]/g, '');
  return /^(91)?[6-9][0-9]{9}$/.test(digits);
}
