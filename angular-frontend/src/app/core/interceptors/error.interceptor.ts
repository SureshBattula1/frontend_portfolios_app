import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastr = inject(ToastrService);

  return next(req).pipe(
    catchError((error) => {
      let errorMessage = 'An unexpected error occurred';

      if (error.error?.detail) {
        errorMessage = error.error.detail;
      } else if (error.error?.message) {
        errorMessage = error.error.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      // Don't show error toast for authentication requests
      if (!req.url.includes('/auth/')) {
        switch (error.status) {
          case 400:
            toastr.error(errorMessage, 'Bad Request');
            break;
          case 401:
            // Handle in auth interceptor
            break;
          case 403:
            toastr.error('Access forbidden', 'Forbidden');
            break;
          case 404:
            toastr.error('Resource not found', 'Not Found');
            break;
          case 422:
            toastr.error(errorMessage, 'Validation Error');
            break;
          case 500:
            toastr.error('Internal server error. Please try again later.', 'Server Error');
            break;
          default:
            if (error.status !== 0) { // Avoid showing error for network issues
              toastr.error(errorMessage, 'Error');
            }
        }
      }

      return throwError(() => error);
    })
  );
};