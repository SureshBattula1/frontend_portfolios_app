import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { 
  Template, 
  TemplateCreate, 
  TemplateFilter, 
  TemplateCategory 
} from '../../models/template.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TemplateService {
  private apiUrl = `${environment.apiUrl}/templates`;

  constructor(private http: HttpClient) {}

  getAllTemplates(filters?: TemplateFilter): Observable<Template[]> {
    let params = new HttpParams();
    
    if (filters?.category) {
      params = params.set('category', filters.category);
    }
    if (filters?.is_premium !== undefined) {
      params = params.set('is_premium', filters.is_premium.toString());
    }

    return this.http.get<Template[]>(this.apiUrl, { params })
      .pipe(catchError(this.handleError));
  }

  getPopularTemplates(limit: number = 10): Observable<Template[]> {
    const params = new HttpParams().set('limit', limit.toString());
    return this.http.get<Template[]>(`${this.apiUrl}/popular`, { params })
      .pipe(catchError(this.handleError));
  }

  getTemplatesByCategory(category: TemplateCategory): Observable<Template[]> {
    return this.http.get<Template[]>(`${this.apiUrl}/category/${category}`)
      .pipe(catchError(this.handleError));
  }

  searchTemplates(query: string): Observable<Template[]> {
    const params = new HttpParams().set('q', query);
    return this.http.get<Template[]>(`${this.apiUrl}/search`, { params })
      .pipe(catchError(this.handleError));
  }

  getTemplateById(id: string): Observable<Template> {
    return this.http.get<Template>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  // Admin methods
  createTemplate(templateData: TemplateCreate): Observable<Template> {
    return this.http.post<Template>(this.apiUrl, templateData)
      .pipe(catchError(this.handleError));
  }

  updateTemplate(id: string, updateData: Partial<TemplateCreate>): Observable<Template> {
    return this.http.put<Template>(`${this.apiUrl}/${id}`, updateData)
      .pipe(catchError(this.handleError));
  }

  deleteTemplate(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  // Utility methods
  getTemplateCategories(): TemplateCategory[] {
    return Object.values(TemplateCategory);
  }

  getCategoryDisplayName(category: TemplateCategory): string {
    const names: Record<TemplateCategory, string> = {
      [TemplateCategory.BUSINESS]: 'Business',
      [TemplateCategory.CREATIVE]: 'Creative',
      [TemplateCategory.MEDICAL]: 'Medical',
      [TemplateCategory.EDUCATION]: 'Education',
      [TemplateCategory.TECHNOLOGY]: 'Technology',
      [TemplateCategory.LEGAL]: 'Legal',
      [TemplateCategory.FINANCE]: 'Finance',
      [TemplateCategory.ENTERTAINMENT]: 'Entertainment',
      [TemplateCategory.SPORTS]: 'Sports',
      [TemplateCategory.CONSULTING]: 'Consulting',
      [TemplateCategory.FREELANCER]: 'Freelancer',
      [TemplateCategory.STUDENT]: 'Student',
      [TemplateCategory.GENERAL]: 'General'
    };
    return names[category] || category;
  }

  private handleError(error: any): Observable<never> {
    console.error('Template service error:', error);
    return throwError(() => error);
  }
}