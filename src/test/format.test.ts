import { describe, expect, it } from 'vitest';
import {
  calculateBagTotals,
  calculateCustomKitPricing,
  formatINR,
  isValidIndianPhone,
  isValidIndianPincode,
  resolveCoupon,
} from '../utils/format';
import type { CartItem } from '../types/store';

describe('format & pricing utilities', () => {
  it('formats INR without decimals', () => {
    expect(formatINR(6490)).toBe('₹6,490');
    expect(formatINR(14500)).toBe('₹14,500');
  });

  it('resolves valid coupon codes case-insensitively', () => {
    expect(resolveCoupon(' soiree10 ')?.code).toBe('SOIREE10');
    expect(resolveCoupon('welcome10')?.rate).toBe(0.1);
    expect(resolveCoupon('INVALID')).toBeNull();
  });

  it('computes bag totals, free shipping threshold, and coupon discount', () => {
    const sampleCart: CartItem[] = [
      {
        cartKey: 'prod-1',
        id: 'prod-1',
        name: 'Sample Item',
        price: 3000,
        image: 'img.jpg',
        size: 'M',
        color: 'Champagne',
        quantity: 1,
      },
    ];

    const noCoupon = calculateBagTotals(sampleCart, null);
    expect(noCoupon.subtotal).toBe(3000);
    expect(noCoupon.deliveryCharge).toBe(199);
    expect(noCoupon.freeShippingRemaining).toBe(1999);
    expect(noCoupon.finalTotal).toBe(3199);

    const largeCart: CartItem[] = [{ ...sampleCart[0], quantity: 2 }];
    const coupon = resolveCoupon('SOIREE10');
    const withCoupon = calculateBagTotals(largeCart, coupon);
    expect(withCoupon.subtotal).toBe(6000);
    expect(withCoupon.discountAmount).toBe(600);
    expect(withCoupon.deliveryCharge).toBe(0);
    expect(withCoupon.finalTotal).toBe(5400);
  });

  it('applies 10% custom kit privilege when 3 or more items are selected', () => {
    const twoItems = calculateCustomKitPricing(490, [1000, 1000], 0);
    expect(twoItems.qualifiesForBundlePrivilege).toBe(false);
    expect(twoItems.bundleDiscount).toBe(0);
    expect(twoItems.finalKitTotal).toBe(2490);
    expect(twoItems.remainingForPrivilege).toBe(1);

    const threeItems = calculateCustomKitPricing(490, [1000, 1000, 1000], 190);
    expect(threeItems.qualifiesForBundlePrivilege).toBe(true);
    expect(threeItems.itemsSubtotal).toBe(3680);
    expect(threeItems.bundleDiscount).toBe(368);
    expect(threeItems.finalKitTotal).toBe(3312);
  });

  it('validates Indian phone numbers and PIN codes', () => {
    expect(isValidIndianPhone('+91 98204 51190')).toBe(true);
    expect(isValidIndianPhone('9820451190')).toBe(true);
    expect(isValidIndianPhone('12345')).toBe(false);

    expect(isValidIndianPincode('400001')).toBe(true);
    expect(isValidIndianPincode('000001')).toBe(false);
    expect(isValidIndianPincode('4000')).toBe(false);
  });
});
