import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TemplateService } from '../../core/services/template.service';
import { Template } from '../../models/template.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen">
      <!-- Hero Section -->
      <section class="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center">
            <h1 class="text-5xl md:text-6xl font-bold text-gray-900 mb-6" data-aos="fade-up">
              Create Your Perfect 
              <span class="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                Portfolio
              </span>
            </h1>
            <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto" data-aos="fade-up" data-aos-delay="100">
              Build stunning professional portfolios with our beautiful templates. 
              Perfect for students, professionals, creatives, and businesses.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center" data-aos="fade-up" data-aos-delay="200">
              <a routerLink="/auth/register" 
                 class="bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-primary-700 transition-colors">
                Get Started Free
              </a>
              <a routerLink="/templates" 
                 class="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-medium border border-primary-600 hover:bg-primary-50 transition-colors">
                Browse Templates
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <h2 class="text-4xl font-bold text-gray-900 mb-4" data-aos="fade-up">
              Everything You Need to Shine
            </h2>
            <p class="text-xl text-gray-600" data-aos="fade-up" data-aos-delay="100">
              Professional tools and templates to create your perfect portfolio
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="text-center p-6" data-aos="fade-up" data-aos-delay="100">
              <div class="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
              </div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">Beautiful Templates</h3>
              <p class="text-gray-600">Choose from 20+ professionally designed templates for every profession</p>
            </div>

            <div class="text-center p-6" data-aos="fade-up" data-aos-delay="200">
              <div class="w-16 h-16 bg-secondary-100 text-secondary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"></path>
                </svg>
              </div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">Easy Customization</h3>
              <p class="text-gray-600">Drag-and-drop builder with real-time preview and instant updates</p>
            </div>

            <div class="text-center p-6" data-aos="fade-up" data-aos-delay="300">
              <div class="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">Lightning Fast</h3>
              <p class="text-gray-600">Optimized for speed with instant loading and smooth animations</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Popular Templates -->
      <section class="py-20 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <h2 class="text-4xl font-bold text-gray-900 mb-4" data-aos="fade-up">
              Popular Templates
            </h2>
            <p class="text-xl text-gray-600" data-aos="fade-up" data-aos-delay="100">
              Trending templates loved by professionals worldwide
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div *ngFor="let template of popularTemplates; let i = index" 
                 class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                 [attr.data-aos]="'fade-up'"
                 [attr.data-aos-delay]="i * 100">
              <div class="aspect-w-16 aspect-h-10 bg-gray-200">
                <img [src]="template.thumbnail" 
                     [alt]="template.title"
                     class="w-full h-48 object-cover">
              </div>
              <div class="p-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ template.title }}</h3>
                <p class="text-gray-600 text-sm mb-4">{{ template.description }}</p>
                <div class="flex items-center justify-between">
                  <span class="text-xs text-primary-600 bg-primary-100 px-2 py-1 rounded">
                    {{ getCategoryDisplayName(template.category) }}
                  </span>
                  <span *ngIf="template.is_premium" class="text-xs text-yellow-600 bg-yellow-100 px-2 py-1 rounded">
                    Premium
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div class="text-center mt-12">
            <a routerLink="/templates" 
               class="bg-primary-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors">
              View All Templates
            </a>
          </div>
        </div>
      </section>

      <!-- Pricing Section -->
      <section class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <h2 class="text-4xl font-bold text-gray-900 mb-4" data-aos="fade-up">
              Simple, Transparent Pricing
            </h2>
            <p class="text-xl text-gray-600" data-aos="fade-up" data-aos-delay="100">
              Start free, upgrade when you're ready
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <!-- Free Trial -->
            <div class="bg-white border border-gray-200 rounded-lg p-8 text-center" data-aos="fade-up">
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Free Trial</h3>
              <div class="text-4xl font-bold text-gray-900 mb-2">₹0</div>
              <div class="text-gray-600 mb-6">3 days free</div>
              <ul class="text-left space-y-3 mb-8">
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                  </svg>
                  All templates access
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                  </svg>
                  Portfolio builder
                </li>
              </ul>
              <a routerLink="/auth/register" class="w-full bg-gray-100 text-gray-800 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors block">
                Start Free Trial
              </a>
            </div>

            <!-- Most Popular -->
            <div class="bg-primary-600 text-white rounded-lg p-8 text-center relative" data-aos="fade-up" data-aos-delay="100">
              <div class="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <span class="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-medium">Most Popular</span>
              </div>
              <h3 class="text-2xl font-bold mb-4">Half Yearly</h3>
              <div class="text-4xl font-bold mb-2">₹600</div>
              <div class="text-primary-200 mb-6">6 months</div>
              <ul class="text-left space-y-3 mb-8">
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                  </svg>
                  Everything in Free
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                  </svg>
                  Premium templates
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                  </svg>
                  Analytics dashboard
                </li>
              </ul>
              <a routerLink="/pricing" class="w-full bg-white text-primary-600 py-3 px-4 rounded-lg font-medium hover:bg-gray-100 transition-colors block">
                Choose Plan
              </a>
            </div>

            <!-- Yearly -->
            <div class="bg-white border border-gray-200 rounded-lg p-8 text-center" data-aos="fade-up" data-aos-delay="200">
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Yearly</h3>
              <div class="text-4xl font-bold text-gray-900 mb-2">₹999</div>
              <div class="text-gray-600 mb-6">12 months</div>
              <ul class="text-left space-y-3 mb-8">
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                  </svg>
                  Everything in Half Yearly
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                  </svg>
                  Custom domain
                </li>
                <li class="flex items-center">
                  <svg class="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                  </svg>
                  Priority support
                </li>
              </ul>
              <a routerLink="/pricing" class="w-full bg-gray-100 text-gray-800 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors block">
                Choose Plan
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div class="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 class="text-4xl font-bold text-white mb-4" data-aos="fade-up">
            Ready to Build Your Portfolio?
          </h2>
          <p class="text-xl text-primary-100 mb-8" data-aos="fade-up" data-aos-delay="100">
            Join thousands of professionals who trust us with their online presence
          </p>
          <a routerLink="/auth/register" 
             class="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-medium hover:bg-gray-100 transition-colors"
             data-aos="fade-up" data-aos-delay="200">
            Start Your Free Trial
          </a>
        </div>
      </section>
    </div>
  `,
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  popularTemplates: Template[] = [];

  constructor(private templateService: TemplateService) {}

  ngOnInit() {
    this.loadPopularTemplates();
  }

  private loadPopularTemplates() {
    this.templateService.getPopularTemplates(6).subscribe({
      next: (templates) => {
        this.popularTemplates = templates;
      },
      error: (error) => {
        console.error('Error loading popular templates:', error);
      }
    });
  }

  getCategoryDisplayName(category: string): string {
    return this.templateService.getCategoryDisplayName(category as any);
  }
}