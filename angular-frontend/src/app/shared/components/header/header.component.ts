import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../models/user.model';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="bg-white shadow-md border-b border-gray-200 sticky top-0 z-50">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <div class="flex items-center">
            <a routerLink="/" class="flex items-center space-x-2">
              <div class="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                <span class="text-white font-bold text-sm">P</span>
              </div>
              <span class="text-xl font-bold text-gray-900">Portfolio Platform</span>
            </a>
          </div>

          <!-- Navigation Links -->
          <div class="hidden md:flex items-center space-x-8">
            <a routerLink="/pricing" routerLinkActive="text-primary-600" class="text-gray-700 hover:text-primary-600 transition-colors">
              Pricing
            </a>
            <a routerLink="/templates" routerLinkActive="text-primary-600" class="text-gray-700 hover:text-primary-600 transition-colors">
              Templates
            </a>
          </div>

          <!-- User Menu -->
          <div class="flex items-center space-x-4">
            <ng-container *ngIf="!isAuthenticated; else userMenu">
              <a routerLink="/auth/login" class="text-gray-700 hover:text-primary-600 transition-colors">
                Sign In
              </a>
              <a routerLink="/auth/register" 
                 class="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                Get Started
              </a>
            </ng-container>

            <ng-template #userMenu>
              <div class="relative" (click)="toggleUserMenu()">
                <button class="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors">
                  <div class="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                    <span class="text-sm font-medium">
                      {{ currentUser?.first_name?.charAt(0) }}{{ currentUser?.last_name?.charAt(0) }}
                    </span>
                  </div>
                  <span class="hidden md:block">{{ currentUser?.first_name }}</span>
                </button>

                <!-- Dropdown Menu -->
                <div *ngIf="showUserMenu" class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                  <a routerLink="/dashboard" class="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors">
                    Dashboard
                  </a>
                  <a routerLink="/dashboard/profile" class="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors">
                    Profile
                  </a>
                  <a routerLink="/dashboard/subscription" class="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors">
                    Subscription
                  </a>
                  <div class="border-t border-gray-200 my-1"></div>
                  <button (click)="logout()" class="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors">
                    Sign Out
                  </button>
                </div>
              </div>
            </ng-template>

            <!-- Mobile Menu Button -->
            <button class="md:hidden p-2" (click)="toggleMobileMenu()">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile Menu -->
        <div *ngIf="showMobileMenu" class="md:hidden border-t border-gray-200 py-4">
          <div class="space-y-2">
            <a routerLink="/pricing" class="block py-2 text-gray-700 hover:text-primary-600">Pricing</a>
            <a routerLink="/templates" class="block py-2 text-gray-700 hover:text-primary-600">Templates</a>
            <ng-container *ngIf="!isAuthenticated">
              <a routerLink="/auth/login" class="block py-2 text-gray-700 hover:text-primary-600">Sign In</a>
              <a routerLink="/auth/register" class="block py-2 text-primary-600 font-medium">Get Started</a>
            </ng-container>
          </div>
        </div>
      </nav>
    </header>
  `,
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  currentUser: User | null = null;
  isAuthenticated = false;
  showUserMenu = false;
  showMobileMenu = false;
  private destroy$ = new Subject<void>();

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authService.currentUser$
      .pipe(takeUntil(this.destroy$))
      .subscribe(user => {
        this.currentUser = user;
      });

    this.authService.isAuthenticated$
      .pipe(takeUntil(this.destroy$))
      .subscribe(isAuth => {
        this.isAuthenticated = isAuth;
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  toggleUserMenu() {
    this.showUserMenu = !this.showUserMenu;
  }

  toggleMobileMenu() {
    this.showMobileMenu = !this.showMobileMenu;
  }

  logout() {
    this.authService.logout();
    this.showUserMenu = false;
  }
}