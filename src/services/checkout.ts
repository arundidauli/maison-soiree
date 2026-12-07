import type {
  CartItem,
  Coupon,
  CustomerDetails,
  OrderPayload,
  PaymentMethod,
} from '../types/store';
import { calculateBagTotals } from '../utils/format';

export function buildRazorpayOrderPayload(params: {
  cart: CartItem[];
  coupon: Coupon | null;
  customer: CustomerDetails;
  paymentMethod: PaymentMethod;
}): OrderPayload {
  const totals = calculateBagTotals(params.cart, params.coupon);
  const orderReference = `MS-${Math.floor(100000 + Math.random() * 900000)}`;

  return {
    orderId: orderReference,
    currency: 'INR',
    amountInPaise: totals.finalTotal * 100,
    subtotal: totals.subtotal,
    discountAmount: totals.discountAmount,
    deliveryCharge: totals.deliveryCharge,
    totalAmount: totals.finalTotal,
    couponCode: params.coupon?.code ?? null,
    paymentGateway: 'Razorpay (Staging Architecture)',
    method: params.paymentMethod,
    discreetPackaging: true,
    createdAt: new Date().toISOString(),
    customer: { ...params.customer },
    items: params.cart.map((item) => ({ ...item })),
  };
}
