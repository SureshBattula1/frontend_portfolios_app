# Portfolio Platform - Angular 18 Frontend

A comprehensive portfolio platform built with Angular 18, TypeScript, and standalone components. This application allows users to create, customize, and manage professional portfolios using various templates.

## 🚀 Features

### Core Features
- **JWT Authentication** - Secure login/register with refresh tokens
- **3-Day Free Trial** - Users get 3 days free access
- **Subscription Management** - Monthly/Half-yearly/Yearly plans with Razorpay
- **Template Gallery** - 20+ professional templates for different professions
- **Portfolio Builder** - Drag-and-drop interface with real-time preview
- **Public Portfolio** - Unique URLs for each portfolio
- **Admin Panel** - Template and user management
- **Responsive Design** - Mobile-first approach with TailwindCSS

### Template Categories
- **Business** - Executive, Entrepreneur templates
- **Creative** - Artist, Photographer, Designer templates  
- **Medical** - Doctor, Healthcare professional templates
- **Technology** - Software Developer, IT professional templates
- **Education** - Teacher, Academic templates
- **Student** - University, College student templates
- **Legal** - Lawyer, Legal professional templates
- **Finance** - Financial advisor, Analyst templates
- **Entertainment** - Actor, Model, Musician templates
- **Sports** - Athlete, Coach templates
- **Consulting** - Business consultant templates
- **Freelancer** - General freelancer templates

## 🛠️ Technology Stack

- **Angular 18** - Latest version with standalone components
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first CSS framework
- **Angular Material** - UI components
- **RxJS** - Reactive programming
- **Razorpay** - Payment gateway integration
- **AOS (Animate On Scroll)** - Scroll animations
- **NGX-Toastr** - Toast notifications
- **Swiper.js** - Touch slider

## 📁 Project Structure

```
src/
├── app/
│   ├── core/                     # Core functionality
│   │   ├── guards/               # Route guards
│   │   ├── interceptors/         # HTTP interceptors  
│   │   └── services/             # Core services
│   ├── features/                 # Feature modules
│   │   ├── auth/                 # Authentication
│   │   ├── dashboard/            # User dashboard
│   │   ├── portfolio/            # Portfolio management
│   │   ├── templates/            # Template gallery
│   │   ├── subscription/         # Payment & subscription
│   │   ├── admin/                # Admin panel
│   │   └── home/                 # Landing page
│   ├── shared/                   # Shared components
│   │   └── components/           # Reusable components
│   ├── models/                   # TypeScript interfaces
│   └── data/                     # Static data & templates
├── assets/                       # Static assets
└── environments/                 # Environment configs
```

## 🔧 Services

### Core Services
- **AuthService** - Authentication, JWT token management
- **PortfolioService** - Portfolio CRUD operations
- **TemplateService** - Template management
- **PaymentService** - Razorpay integration
- **LoadingService** - Global loading state

### Guards
- **AuthGuard** - Protect authenticated routes
- **NoAuthGuard** - Redirect authenticated users
- **SubscriptionGuard** - Check subscription status
- **AdminGuard** - Admin-only routes

## 🎨 UI/UX Features

- **Modern Design** - Clean, professional interface
- **Dark/Light Mode** - Theme switching (ready to implement)
- **Animations** - Smooth transitions and micro-interactions
- **Responsive** - Mobile-first responsive design
- **Accessibility** - WCAG compliant
- **Loading States** - Global and component-level loading
- **Error Handling** - User-friendly error messages

## 💰 Subscription Plans

### Free Trial (3 Days)
- All template access
- Portfolio builder
- Basic features

### Monthly Plan (₹150)
- Everything in Free
- Premium templates
- Analytics dashboard
- Email support

### Half-Yearly Plan (₹600) - Most Popular
- Everything in Monthly
- Priority support
- Advanced customization
- 33% savings

### Yearly Plan (₹999)
- Everything in Half-Yearly  
- Custom domain support
- White label solution
- API access
- 44% savings

## 🔒 Security Features

- **JWT Authentication** - Secure token-based auth
- **Route Guards** - Protected routes
- **HTTP Interceptors** - Automatic token attachment
- **Input Validation** - Form validation
- **XSS Protection** - Sanitized inputs
- **CORS Handling** - Proper CORS configuration

## 📱 Responsive Design

- **Mobile First** - Optimized for mobile devices
- **Tablet Support** - Perfect tablet experience
- **Desktop Optimized** - Full desktop functionality
- **Touch Friendly** - Touch gestures support

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Angular CLI 18+
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd angular-frontend
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Configure environment**
```bash
# Update src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8001/api',
  razorpayKeyId: 'your_razorpay_key_id'
};
```

4. **Start development server**
```bash
ng serve
```

5. **Open browser**
Navigate to `http://localhost:4200`

### Build for Production

```bash
ng build --configuration production
```

## 🔧 Configuration

### Environment Variables
- `apiUrl` - Backend API URL
- `razorpayKeyId` - Razorpay payment key
- `production` - Production flag

### Backend Integration
The frontend is designed to work with FastAPI backend. Update the `apiUrl` in environment files to point to your backend server.

## 📚 Documentation

### Component Documentation
Each component includes:
- Type definitions
- Input/Output properties
- Usage examples
- Styling guidelines

### Service Documentation
Services include:
- Method signatures
- Error handling
- Usage patterns
- Integration examples

## 🧪 Testing

```bash
# Run unit tests
ng test

# Run e2e tests  
ng e2e

# Generate coverage report
ng test --code-coverage
```

## 🚀 Deployment

### Build Process
1. Run production build
2. Configure environment variables
3. Deploy to hosting platform
4. Configure routing for SPA

### Hosting Options
- **Netlify** - Recommended for static hosting
- **Vercel** - Great for Angular apps
- **AWS S3** - Scalable hosting
- **Firebase Hosting** - Google's hosting platform

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Email: support@portfolioplatform.com
- Documentation: [docs.portfolioplatform.com]

## 🎯 Roadmap

### Phase 1 (Current)
- ✅ Core authentication
- ✅ Template system
- ✅ Portfolio builder
- ✅ Payment integration

### Phase 2 (Next)
- [ ] Advanced animations
- [ ] SEO optimization
- [ ] Social sharing
- [ ] Export to PDF

### Phase 3 (Future)
- [ ] Real-time collaboration
- [ ] AI-powered suggestions
- [ ] Advanced analytics
- [ ] Mobile app

---

Built with ❤️ using Angular 18 and TypeScript