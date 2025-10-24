# Octagon Capital 🚀

**AI-Powered Cryptocurrency Investment Platform**

Octagon Capital is a premium, institutional-grade portfolio management platform that combines advanced analytics, automated rebalancing, and real-time market data to help investors make data-driven decisions in cryptocurrency markets.

![Octagon Capital](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Next.js](https://img.shields.io/badge/Next.js-15.5.6-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Prisma](https://img.shields.io/badge/Prisma-6.17.1-green)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.14-38B2AC)

## ✨ Features

### 🎯 **Core Portfolio Management**
- **Multi-Portfolio Support**: Manage multiple investment portfolios
- **Real-Time Asset Tracking**: Live price updates and portfolio valuation
- **Advanced Analytics**: Sharpe ratio, beta, alpha, and performance attribution
- **Automated Rebalancing**: AI-powered portfolio optimization
- **Risk Management**: Comprehensive risk metrics and VaR calculations

### 📊 **Advanced Analytics**
- **Risk Metrics**: Sharpe ratio, Sortino ratio, beta, alpha, volatility
- **Performance Attribution**: Brinson-Fachler attribution analysis
- **Asset Allocation**: Current vs target allocation monitoring
- **Drawdown Analysis**: Maximum drawdown and recovery tracking
- **Benchmark Comparison**: Performance vs market indices

### 🔄 **Intelligent Rebalancing**
- **Target Allocation Templates**: Conservative, Balanced, and Aggressive presets
- **Drift Monitoring**: Automated alerts when allocations deviate
- **Cost Analysis**: Transaction cost impact assessment
- **Tax Optimization**: Tax-efficient rebalancing strategies

### 🛡️ **Enterprise Security**
- **NextAuth Integration**: Secure authentication with OAuth providers
- **Type Safety**: 100% TypeScript coverage with strict mode
- **Input Validation**: Comprehensive Zod schema validation
- **Error Boundaries**: Graceful error handling throughout the app

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- PostgreSQL database

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/octagon-capital-app.git
   cd octagon-capital-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Configure your environment variables:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/octagon_capital"

   # NextAuth
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key"

   # OAuth Providers (optional)
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   GITHUB_ID="your-github-client-id"
   GITHUB_SECRET="your-github-client-secret"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication routes
│   ├── (dashboard)/       # Protected dashboard routes
│   ├── api/               # API routes
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── dashboard/        # Dashboard-specific components
│   ├── auth/             # Authentication components
│   └── icons.tsx         # Icon components
├── lib/                   # Utility libraries
│   ├── auth.ts           # Authentication configuration
│   ├── db.ts             # Database connection
│   ├── utils.ts          # General utilities
│   └── portfolio-analytics.ts # Analytics calculations
├── types/                 # TypeScript type definitions
├── styles/               # CSS and styling files
└── __tests__/            # Test utilities and mocks

docs/                      # Documentation
├── api/                  # API documentation
├── user-guide.md         # User guide
└── deployment.md         # Deployment guide
```

## 🧪 Testing

Comprehensive testing suite with multiple testing strategies:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui
```

### Testing Stack
- **Jest**: Unit testing framework
- **React Testing Library**: Component testing utilities
- **Playwright**: End-to-end testing
- **MSW**: API mocking for testing

## 🏗️ Development

### Available Scripts

```bash
# Development
npm run dev              # Start development server with Turbopack
npm run build           # Create production build
npm run start           # Start production server
npm run lint            # Run ESLint
npm run type-check      # Run TypeScript checks

# Testing
npm test                # Run Jest tests
npm run test:watch      # Run tests in watch mode
npm run test:coverage   # Run tests with coverage report
npm run test:e2e        # Run Playwright E2E tests
npm run test:e2e:ui     # Run E2E tests with UI

# Database
npx prisma studio       # Open Prisma Studio
npx prisma db push      # Push schema changes
npx prisma migrate dev  # Create and apply migrations

# Code Quality
npm run lint:fix        # Fix ESLint issues
npm run format          # Format code with Prettier
```

### Code Quality

- **ESLint**: Configured with Next.js and TypeScript rules
- **Prettier**: Code formatting with Tailwind CSS plugin
- **TypeScript**: Strict mode with comprehensive type checking
- **Husky**: Git hooks for pre-commit quality checks

### Key Technologies

- **Framework**: Next.js 15.5.6 with App Router
- **Language**: TypeScript 5.0 with strict mode
- **Database**: PostgreSQL with Prisma ORM
- **Styling**: TailwindCSS 4.1.14 with shadcn/ui components
- **Authentication**: NextAuth.js with OAuth providers
- **State Management**: React Query (TanStack Query)
- **Real-time**: Socket.io for WebSocket connections
- **Testing**: Jest, React Testing Library, Playwright
- **Deployment**: Vercel (recommended)

## 📊 API Documentation

Complete API documentation is available at `/docs/api/openapi.yaml` or visit the live API docs when running the application.

### API Features
- RESTful API with OpenAPI 3.0 specification
- Comprehensive portfolio management endpoints
- Advanced analytics and risk metrics
- Real-time market data integration
- Authentication with NextAuth sessions

## 🚀 Deployment

### Production Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel (Recommended)**
   ```bash
   npx vercel
   ```

3. **Or deploy to other platforms**
   - Netlify
   - Railway
   - DigitalOcean App Platform
   - AWS Amplify

### Environment Variables for Production

```env
# Production Database
DATABASE_URL="postgresql://username:password@host:5432/database"

# NextAuth Production
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-production-secret"

# OAuth Providers
GOOGLE_CLIENT_ID="your-production-google-client-id"
GOOGLE_CLIENT_SECRET="your-production-google-client-secret"

# Production Settings
NODE_ENV="production"
```

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes and add tests
4. Run the test suite: `npm test`
5. Submit a pull request

### Development Guidelines

- Follow the existing code style and conventions
- Add tests for new features
- Update documentation as needed
- Use conventional commits
- Ensure TypeScript types are comprehensive

## 📋 Roadmap

### ✅ Completed Features
- [x] User authentication with NextAuth
- [x] Portfolio management and asset tracking
- [x] Advanced portfolio analytics and risk metrics
- [x] Automated portfolio rebalancing
- [x] Real-time market data integration
- [x] Comprehensive testing suite
- [x] Production-ready build system

### 🔄 Currently Working On
- [ ] Enhanced API endpoints and WebSocket integration
- [ ] Documentation completion
- [ ] Production deployment preparation

### 🎯 Upcoming Features
- [ ] AI Voice Assistant for portfolio queries
- [ ] Advanced charting with TradingView integration
- [ ] Clan system for social investing
- [ ] Mobile app development
- [ ] Multi-language support

## 🆘 Support

### Getting Help
- **Documentation**: Visit our comprehensive [User Guide](docs/user-guide.md)
- **API Documentation**: Check the [OpenAPI specification](docs/api/openapi.yaml)
- **Community**: Join our Discord community (coming soon)
- **Email**: support@octagon.capital

### Bug Reports
Please use the GitHub issue tracker for bug reports and feature requests.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org) and the amazing React ecosystem
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide React](https://lucide.dev)
- Styling with [TailwindCSS](https://tailwindcss.com)
- Database management with [Prisma](https://prisma.io)

---

**Octagon Capital** - *AI-Powered Investment Intelligence*

*Empowering investors with data-driven insights and institutional-grade tools.*
