# Portfolio Platform - FastAPI Backend

A comprehensive backend API for the Portfolio Platform built with FastAPI, MongoDB, and modern Python practices. This API supports user authentication, portfolio management, template system, and payment processing.

## 🚀 Features

### Core Features
- **JWT Authentication** - Secure authentication with access/refresh tokens
- **User Management** - Registration, login, profile management
- **Portfolio System** - Create, edit, publish portfolios with templates
- **Template Engine** - 20+ professional templates with categorization
- **Payment Integration** - Razorpay subscription management
- **Admin Panel** - Template and user management APIs
- **File Upload** - Resume and certificate upload support
- **Email System** - Email verification and password reset
- **Analytics** - Portfolio view tracking and usage statistics

### API Endpoints

#### Authentication (`/api/auth`)
- `POST /register` - User registration
- `POST /login` - User login
- `GET /me` - Get current user info
- `GET /subscription-status` - Check subscription status
- `POST /verify-email` - Email verification
- `POST /forgot-password` - Request password reset
- `POST /reset-password` - Reset password with token
- `POST /refresh-token` - Refresh access token

#### Portfolios (`/api/portfolios`)
- `GET /` - Get user portfolios
- `POST /` - Create new portfolio
- `GET /{id}` - Get portfolio by ID
- `PUT /{id}` - Update portfolio
- `DELETE /{id}` - Delete portfolio
- `POST /{id}/duplicate` - Duplicate portfolio
- `GET /public/{slug}` - Get public portfolio

#### Templates (`/api/templates`)
- `GET /` - Get all templates (with filters)
- `GET /popular` - Get popular templates
- `GET /category/{category}` - Get templates by category
- `GET /search` - Search templates
- `GET /{id}` - Get template by ID
- `POST /` - Create template (Admin)
- `PUT /{id}` - Update template (Admin)
- `DELETE /{id}` - Delete template (Admin)

#### Payments (`/api/payments`)
- `GET /plans` - Get subscription plans
- `POST /create-order` - Create payment order
- `POST /verify` - Verify payment
- `GET /history` - Get payment history
- `POST /cancel-subscription` - Cancel subscription

## 🛠️ Technology Stack

- **FastAPI** - Modern, fast web framework
- **Python 3.9+** - Latest Python features
- **MongoDB** - NoSQL database with Motor async driver
- **Pydantic** - Data validation and settings management
- **JWT** - JSON Web Tokens for authentication
- **Razorpay** - Payment gateway integration
- **Passlib** - Password hashing
- **Python-Jose** - JWT handling
- **Motor** - Async MongoDB driver
- **Email Validation** - Email format validation

## 📁 Project Structure

```
backend/
├── models/                       # Pydantic models
│   ├── user.py                   # User related models
│   ├── portfolio.py              # Portfolio models
│   ├── template.py               # Template models
│   └── payment.py                # Payment models
├── services/                     # Business logic layer
│   ├── auth_service.py           # Authentication logic
│   ├── portfolio_service.py      # Portfolio operations
│   ├── template_service.py       # Template management
│   └── payment_service.py        # Payment processing
├── api/                          # API route handlers
│   ├── auth.py                   # Auth endpoints
│   ├── portfolios.py             # Portfolio endpoints
│   ├── templates.py              # Template endpoints
│   └── payments.py               # Payment endpoints
├── core/                         # Core functionality
│   └── auth.py                   # JWT utilities
├── main_server.py                # FastAPI application
└── requirements_new.txt          # Dependencies
```

## 🗄️ Database Schema

### Users Collection
```python
{
  "id": "string",
  "email": "string",
  "password_hash": "string", 
  "first_name": "string",
  "last_name": "string",
  "role": "user|admin",
  "is_email_verified": "boolean",
  "profile_image": "string",
  "created_at": "datetime",
  "subscription": "UserSubscription"
}
```

### Portfolios Collection
```python
{
  "id": "string",
  "user_id": "string",
  "title": "string",
  "slug": "string",
  "template_id": "string",
  "status": "draft|published|archived",
  "visibility": "public|private|password_protected",
  "blocks": "PortfolioBlock[]",
  "theme_settings": "object",
  "views_count": "number",
  "created_at": "datetime"
}
```

### Templates Collection
```python
{
  "id": "string",
  "name": "string", 
  "title": "string",
  "category": "business|creative|medical|...",
  "difficulty": "beginner|intermediate|advanced",
  "blocks": "TemplateBlock[]",
  "default_theme_settings": "object",
  "is_premium": "boolean",
  "usage_count": "number",
  "rating": "number"
}
```

## 🔒 Security Features

### Authentication
- **JWT Tokens** - Secure access/refresh token system
- **Password Hashing** - bcrypt password hashing
- **Email Verification** - Email confirmation required
- **Token Refresh** - Automatic token refresh mechanism

### Authorization  
- **Role-based Access** - User/Admin role system
- **Route Protection** - Protected endpoints
- **Subscription Checks** - Access control based on subscription

### Data Protection
- **Input Validation** - Pydantic model validation
- **SQL Injection Prevention** - MongoDB parameterized queries
- **CORS Configuration** - Proper CORS setup
- **Rate Limiting** - API rate limiting (ready to implement)

## 💰 Subscription System

### Plans
- **Free Trial** - 3 days free access
- **Monthly** - ₹150/month
- **Half-Yearly** - ₹600/6 months (33% savings)
- **Yearly** - ₹999/12 months (44% savings)

### Payment Flow
1. User selects plan
2. Create Razorpay order
3. Process payment
4. Verify payment signature
5. Activate subscription
6. Update user access

## 🚀 Getting Started

### Prerequisites
- Python 3.9+
- MongoDB 4.4+
- Razorpay account (for payments)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd backend
```

2. **Create virtual environment**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install dependencies**
```bash
pip install -r requirements_new.txt
```

4. **Set environment variables**
```bash
# Create .env file
MONGO_URL=mongodb://localhost:27017
DB_NAME=portfolio_platform
JWT_SECRET_KEY=your-secret-key-here
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
```

5. **Start the server**
```bash
python main_server.py
```

6. **API Documentation**
Visit `http://localhost:8001/docs` for Swagger UI

### Docker Setup (Optional)

```dockerfile
FROM python:3.9

WORKDIR /app
COPY requirements_new.txt .
RUN pip install -r requirements_new.txt

COPY . .
EXPOSE 8001
CMD ["python", "main_server.py"]
```

## 🔧 Configuration

### Environment Variables
- `MONGO_URL` - MongoDB connection string
- `DB_NAME` - Database name
- `JWT_SECRET_KEY` - JWT signing secret
- `RAZORPAY_KEY_ID` - Razorpay public key
- `RAZORPAY_KEY_SECRET` - Razorpay secret key

### MongoDB Setup
```bash
# Install MongoDB
# Ubuntu
sudo apt-get install mongodb

# macOS
brew install mongodb/brew/mongodb-community

# Start MongoDB
sudo systemctl start mongod
```

## 📊 API Usage Examples

### Authentication
```python
# Register
POST /api/auth/register
{
  "email": "user@example.com",
  "password": "password123",
  "first_name": "John",
  "last_name": "Doe"
}

# Login
POST /api/auth/login
{
  "email": "user@example.com", 
  "password": "password123"
}
```

### Portfolio Management
```python
# Create Portfolio
POST /api/portfolios
{
  "title": "My Portfolio",
  "template_id": "business-executive",
  "description": "Professional portfolio"
}

# Update Portfolio
PUT /api/portfolios/{id}
{
  "title": "Updated Portfolio",
  "blocks": [...],
  "theme_settings": {...}
}
```

### Payment Processing
```python
# Create Payment Order
POST /api/payments/create-order
{
  "plan_type": "half_yearly",
  "amount": 600,
  "currency": "INR"
}

# Verify Payment
POST /api/payments/verify
{
  "razorpay_payment_id": "pay_xxx",
  "razorpay_order_id": "order_xxx", 
  "razorpay_signature": "signature_xxx"
}
```

## 🧪 Testing

### Unit Tests
```bash
# Run tests
pytest

# Run with coverage
pytest --cov=app tests/

# Generate HTML coverage report
pytest --cov=app --cov-report=html tests/
```

### API Testing
```bash
# Using curl
curl -X POST "http://localhost:8001/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "password"}'

# Using httpie
http POST localhost:8001/api/auth/login email=test@example.com password=password
```

## 📈 Performance Optimization

### Database Optimization
- **Indexes** - Proper indexing on frequently queried fields
- **Aggregation** - Optimized aggregation pipelines
- **Connection Pooling** - Efficient connection management

### API Optimization
- **Async/Await** - Non-blocking I/O operations
- **Pagination** - Large result set pagination
- **Caching** - Redis caching (ready to implement)
- **Response Compression** - Gzip compression

## 🚀 Deployment

### Production Setup
```bash
# Install production server
pip install gunicorn

# Run with Gunicorn
gunicorn main_server:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8001
```

### Docker Deployment
```bash
docker build -t portfolio-api .
docker run -p 8001:8001 portfolio-api
```

### Environment Setup
- Set production environment variables
- Configure MongoDB connection
- Set up SSL certificates
- Configure reverse proxy (nginx)

## 📚 API Documentation

### Swagger UI
- Development: `http://localhost:8001/docs`
- Interactive API documentation
- Test endpoints directly

### ReDoc
- Alternative docs: `http://localhost:8001/redoc`
- Clean, responsive documentation

### OpenAPI Schema
- Schema: `http://localhost:8001/openapi.json`
- Machine-readable API specification

## 🔍 Monitoring & Logging

### Logging
```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
```

### Health Checks
```python
@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "service": "portfolio-platform-api"}
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)  
5. Open Pull Request

### Code Style
- Follow PEP 8 guidelines
- Use type hints
- Write docstrings
- Add unit tests

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Email: support@portfolioplatform.com
- Documentation: [docs.portfolioplatform.com]

---

Built with ❤️ using FastAPI and Python