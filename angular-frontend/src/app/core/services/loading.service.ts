import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private loadingQueue: string[] = [];
  
  public loading$ = this.loadingSubject.asObservable();

  show(identifier?: string): void {
    if (identifier) {
      if (!this.loadingQueue.includes(identifier)) {
        this.loadingQueue.push(identifier);
      }
    } else {
      this.loadingQueue.push('default');
    }
    
    this.updateLoadingState();
  }

  hide(identifier?: string): void {
    const id = identifier || 'default';
    const index = this.loadingQueue.indexOf(id);
    
    if (index > -1) {
      this.loadingQueue.splice(index, 1);
    }
    
    this.updateLoadingState();
  }

  private updateLoadingState(): void {
    this.loadingSubject.next(this.loadingQueue.length > 0);
  }

  isLoading(): boolean {
    return this.loadingSubject.value;
  }

  // Clear all loading states
  clear(): void {
    this.loadingQueue = [];
    this.updateLoadingState();
  }
}