export interface Payment {
  id: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  plan_type: PlanType;
  razorpay_order_id?: string;
  created_at: Date;
}

export enum PaymentStatus {
  PENDING = 'pending',
  SUCCESS = 'success',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded'
}

export enum PlanType {
  MONTHLY = 'monthly',
  HALF_YEARLY = 'half_yearly',
  YEARLY = 'yearly'
}

export interface PaymentCreate {
  plan_type: PlanType;
  amount: number;
  currency: string;
}

export interface PaymentVerify {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

export interface SubscriptionPlanOption {
  id: string;
  name: string;
  plan_type: PlanType;
  amount: number;
  currency: string;
  duration_months: number;
  features: string[];
  is_popular?: boolean;
  discount_percentage?: number;
}

export interface PaymentOrderResponse {
  payment_id: string;
  razorpay_order_id: string;
  amount: number;
  currency: string;
  key: string;
  plan_details: {
    amount: number;
    duration_months: number;
    name: string;
  };
}

export interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  image?: string;
  order_id: string;
  handler: (response: any) => void;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  notes?: { [key: string]: string };
  theme?: {
    color?: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
}

declare global {
  interface Window {
    Razorpay: any;
  }
}