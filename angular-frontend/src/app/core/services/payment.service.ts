import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { 
  Payment, 
  PaymentCreate, 
  PaymentVerify, 
  SubscriptionPlanOption, 
  PaymentOrderResponse,
  RazorpayOptions
} from '../../models/payment.model';
import { environment } from '../../../environments/environment';

declare const Razorpay: any;

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private apiUrl = `${environment.apiUrl}/payments`;

  constructor(private http: HttpClient) {}

  getSubscriptionPlans(): Observable<{ plans: SubscriptionPlanOption[] }> {
    return this.http.get<{ plans: SubscriptionPlanOption[] }>(`${this.apiUrl}/plans`)
      .pipe(catchError(this.handleError));
  }

  createPaymentOrder(paymentData: PaymentCreate): Observable<PaymentOrderResponse> {
    return this.http.post<PaymentOrderResponse>(`${this.apiUrl}/create-order`, paymentData)
      .pipe(catchError(this.handleError));
  }

  verifyPayment(verifyData: PaymentVerify): Observable<any> {
    return this.http.post(`${this.apiUrl}/verify`, verifyData)
      .pipe(catchError(this.handleError));
  }

  getPaymentHistory(): Observable<Payment[]> {
    return this.http.get<Payment[]>(`${this.apiUrl}/history`)
      .pipe(catchError(this.handleError));
  }

  cancelSubscription(): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/cancel-subscription`, {})
      .pipe(catchError(this.handleError));
  }

  // Razorpay integration
  loadRazorpayScript(): Promise<boolean> {
    return new Promise((resolve) => {
      if (typeof Razorpay !== 'undefined') {
        resolve(true);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  async processPayment(
    orderData: PaymentOrderResponse,
    userInfo: { name: string; email: string; phone?: string }
  ): Promise<any> {
    const scriptLoaded = await this.loadRazorpayScript();
    if (!scriptLoaded) {
      throw new Error('Failed to load Razorpay SDK');
    }

    return new Promise((resolve, reject) => {
      const options: RazorpayOptions = {
        key: orderData.key,
        amount: orderData.amount * 100, // Amount in paise
        currency: orderData.currency,
        name: environment.appName,
        description: `${orderData.plan_details.name} Subscription`,
        order_id: orderData.razorpay_order_id,
        handler: (response: any) => {
          resolve(response);
        },
        prefill: {
          name: userInfo.name,
          email: userInfo.email,
          contact: userInfo.phone
        },
        theme: {
          color: '#3B82F6'
        },
        modal: {
          ondismiss: () => {
            reject(new Error('Payment cancelled by user'));
          }
        }
      };

      const razorpay = new Razorpay(options);
      razorpay.open();
    });
  }

  // Utility methods
  formatCurrency(amount: number, currency: string = 'INR'): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  }

  calculateDiscount(originalPrice: number, discountPercentage: number): number {
    return originalPrice - (originalPrice * discountPercentage / 100);
  }

  private handleError(error: any): Observable<never> {
    console.error('Payment service error:', error);
    return throwError(() => error);
  }
}