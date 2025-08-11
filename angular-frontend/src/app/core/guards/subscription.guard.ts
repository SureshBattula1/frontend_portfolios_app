import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { switchMap, map, take, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

export const SubscriptionGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const toastr = inject(ToastrService);

  return authService.isAuthenticated$.pipe(
    take(1),
    switchMap(isAuthenticated => {
      if (!isAuthenticated) {
        router.navigate(['/auth/login']);
        return of(false);
      }

      return authService.getSubscriptionStatus().pipe(
        map(subscriptionStatus => {
          if (subscriptionStatus.has_access) {
            return true;
          } else {
            toastr.warning(
              'Your subscription has expired. Please upgrade to continue.',
              'Subscription Required'
            );
            router.navigate(['/dashboard/subscription']);
            return false;
          }
        }),
        catchError(() => {
          toastr.error('Unable to verify subscription status. Please try again.');
          router.navigate(['/dashboard']);
          return of(false);
        })
      );
    })
  );
};