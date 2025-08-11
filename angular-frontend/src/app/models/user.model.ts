export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  role: UserRole;
  is_email_verified: boolean;
  profile_image?: string;
  phone?: string;
  created_at: Date;
  subscription?: UserSubscription;
}

export interface UserSubscription {
  id: string;
  user_id: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  start_date: Date;
  end_date: Date;
  payment_id?: string;
  razorpay_subscription_id?: string;
  amount: number;
  currency: string;
  created_at: Date;
  updated_at: Date;
}

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin'
}

export enum SubscriptionPlan {
  FREE = 'free',
  MONTHLY = 'monthly',
  HALF_YEARLY = 'half_yearly',
  YEARLY = 'yearly'
}

export enum SubscriptionStatus {
  ACTIVE = 'active',
  EXPIRED = 'expired',
  CANCELLED = 'cancelled',
  FREE_TRIAL = 'free_trial'
}

export interface UserCreate {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone?: string;
}

export interface UserLogin {
  email: string;
  password: string;
}

export interface UserUpdate {
  first_name?: string;
  last_name?: string;
  phone?: string;
  profile_image?: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  user: User;
}

export interface SubscriptionStatusResponse {
  has_access: boolean;
  days_remaining: number;
  plan: string;
  status?: SubscriptionStatus;
}