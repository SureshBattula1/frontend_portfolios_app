import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { 
  Portfolio, 
  PortfolioCreate, 
  PortfolioUpdate, 
  PortfolioPublicView 
} from '../../models/portfolio.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private apiUrl = `${environment.apiUrl}/portfolios`;

  constructor(private http: HttpClient) {}

  createPortfolio(portfolioData: PortfolioCreate): Observable<Portfolio> {
    return this.http.post<Portfolio>(this.apiUrl, portfolioData)
      .pipe(catchError(this.handleError));
  }

  getUserPortfolios(): Observable<Portfolio[]> {
    return this.http.get<Portfolio[]>(this.apiUrl)
      .pipe(catchError(this.handleError));
  }

  getPortfolioById(id: string): Observable<Portfolio> {
    return this.http.get<Portfolio>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  updatePortfolio(id: string, updateData: PortfolioUpdate): Observable<Portfolio> {
    return this.http.put<Portfolio>(`${this.apiUrl}/${id}`, updateData)
      .pipe(catchError(this.handleError));
  }

  deletePortfolio(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  duplicatePortfolio(id: string): Observable<Portfolio> {
    return this.http.post<Portfolio>(`${this.apiUrl}/${id}/duplicate`, {})
      .pipe(catchError(this.handleError));
  }

  getPublicPortfolio(slug: string): Observable<PortfolioPublicView> {
    return this.http.get<PortfolioPublicView>(`${this.apiUrl}/public/${slug}`)
      .pipe(catchError(this.handleError));
  }

  // Block management
  updatePortfolioBlocks(portfolioId: string, blocks: any[]): Observable<Portfolio> {
    return this.updatePortfolio(portfolioId, { blocks });
  }

  updateThemeSettings(portfolioId: string, themeSettings: any): Observable<Portfolio> {
    return this.updatePortfolio(portfolioId, { theme_settings: themeSettings });
  }

  publishPortfolio(portfolioId: string): Observable<Portfolio> {
    return this.updatePortfolio(portfolioId, { status: 'published' as any });
  }

  unpublishPortfolio(portfolioId: string): Observable<Portfolio> {
    return this.updatePortfolio(portfolioId, { status: 'draft' as any });
  }

  // Analytics
  incrementViews(portfolioId: string): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/${portfolioId}/view`, {})
      .pipe(catchError(this.handleError));
  }

  private handleError(error: any): Observable<never> {
    console.error('Portfolio service error:', error);
    return throwError(() => error);
  }
}