import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const authenticatorInterceptor: HttpInterceptorFn = (req, next) => {
  let token = localStorage.getItem('accessToken');

  let auth = req.clone({
    setHeaders: {
      Authorization: `${token}`,
      //  Authorization: `Bearer ${token}`
    },
  });

  return next(auth).pipe(
    catchError((err: any) => {
      console.log('authenticatorInterceptor err', err);
      if (err.status == 401) {
        // Call refresh token api
      }
      return throwError(() => err);
    })
  );
};
