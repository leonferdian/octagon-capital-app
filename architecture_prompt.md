# Octagon Capital - Complete Development Prompt

## Project Overview
Build a premium AI-powered crypto investment platform called **Octagon Capital** - a comprehensive web application that helps investors make data-driven decisions in cryptocurrency markets.

---

## Tech Stack Requirements

### Frontend
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui components
- **State Management:** Zustand or Redux Toolkit
- **Charts:** Recharts or TradingView Widget
- **Real-time:** Socket.io-client
- **Voice:** Web Speech API + OpenAI Whisper API
- **Authentication:** NextAuth.js

### Backend
- **Runtime:** Node.js 20+ with Express.js
- **Language:** TypeScript
- **Database:** 
  - PostgreSQL (user data, portfolios)
  - TimescaleDB (time-series market data)
  - Redis (caching, sessions)
- **ORM:** Prisma
- **Real-time:** Socket.io
- **APIs:** RESTful + WebSocket
- **Authentication:** JWT + 2FA (speakeasy for TOTP)

### AI & ML
- **Voice Processing:** OpenAI Whisper (STT), ElevenLabs or OpenAI TTS
- **NLP:** OpenAI GPT-4 or Anthropic Claude API
- **Market Analysis:** Custom ML models (Python microservice)

### Infrastructure
- **Hosting:** Vercel (Frontend), AWS/Railway (Backend)
- **Storage:** AWS S3 (documents, assets)
- **CDN:** Cloudflare
- **Monitoring:** Sentry, LogRocket
- **Analytics:** PostHog or Mixpanel

### External APIs
- **Crypto Data:** Binance API, CoinGecko, CryptoCompare
- **News:** NewsAPI, CryptoPanic
- **Payment:** Stripe for subscriptions
- **Notifications:** SendGrid (email), Twilio (SMS)

---

## Core Features to Implement

### 1. Authentication & Security
```typescript
// Features:
- Email/password registration with verification
- 2FA setup (TOTP with QR code, SMS backup)
- Biometric authentication (WebAuthn)
- Session management with Redis
- Password reset flow
- Social login (Google, Twitter optional)
- GDPR-compliant data handling
- Rate limiting on all endpoints
```

### 2. AI Voice Assistant (Floating Robot)
```typescript
// Component: FloatingAIAssistant
- Fixed position bottom-right corner
- Expandable chat interface
- Voice input/output toggle
- Real-time speech-to-text using Whisper API
- Context-aware responses using GPT-4
- Personality settings (Professional/Casual/Friendly)
- Multi-language support (EN, ID, CN, JP)
- Proactive suggestions based on user location
- Step-by-step guidance system
- Troubleshooting assistant
- Voice activation with "Hey Octagon"
```

### 3. Portfolio Management
```typescript
// Features:
- Create/edit multiple portfolios
- Auto-sync with exchange APIs (Binance, Coinbase)
- Manual transaction entry
- Real-time portfolio valuation
- Performance metrics (ROI, GPM, Sharpe Ratio, Max Drawdown)
- Asset allocation pie charts
- Historical performance graphs
- Profit/Loss tracking
- Transaction history
- Export to CSV/PDF
```

### 4. Investment Calculators
```typescript
// Components needed:
- ROI Calculator
- Compounding Interest Calculator
- Gross Profit Margin Calculator
- Net Asset Value Calculator
- Risk-to-Reward Calculator
- DCA (Dollar Cost Averaging) Simulator
- Portfolio Rebalancing Calculator
- Tax Estimation Calculator

// All calculators should:
- Show real-time results
- Have preset scenarios
- Support custom inputs
- Display visual charts
- Allow saving calculations
- Share results feature
```

### 5. Market Analysis Engine
```typescript
// Features:
- Real-time price charts (TradingView integration)
- Technical indicators (MA, RSI, MACD, Bollinger Bands)
- Sentiment analysis dashboard
- Market trends visualization
- Volume analysis
- Correlation matrix
- Heat maps
- Crypto fear & greed index
- Market cap rankings
- Trending coins
```

### 6. Whale Tracking System
```typescript
// Features:
- Track large wallet movements
- Alert on significant transactions (>$1M)
- Whale wallet leaderboard
- Historical whale activity
- Exchange flow analysis
- Smart money following
- Whale accumulation/distribution zones
```

### 7. Clan Community System
```typescript
// Database Schema:
interface Clan {
  id: string;
  name: string;
  logo: string;
  description: string;
  maxMembers: 20;
  leaderId: string;
  createdAt: Date;
  settings: {
    isPublic: boolean;
    autoAccept: boolean;
    minVerification: VerificationLevel;
  }
}

interface ClanMember {
  userId: string;
  clanId: string;
  role: 'Leader' | 'Co-Leader' | 'Elite Member' | 'Member';
  joinedAt: Date;
  portfolioRanking: number;
}

// Features:
- Clan creation (custom name, logo, theme)
- Verification system with criteria checking
- Member invitation system
- Role assignment based on portfolio performance
- Private chat room (Socket.io)
- Voice channels (WebRTC)
- Shared portfolio strategies
- Clan leaderboard (Top/Elite/Rising tiers)
- Monthly rewards distribution (1000/500/200 USDT)
- Voting system for decisions
- Clan analytics dashboard
- Activity feed
- Challenge system
```

### 8. Verification System
```typescript
// Verification Criteria:
interface VerificationCriteria {
  portfolioGrowth: number; // Min 70% over 1-5 years
  netAssetValue: number; // Min 10,000 USDT
  experience: number; // Min 1 year in months
  grossProfitMargin: number; // Min 40%
  maxDrawdown: number; // Max 30%
  sharpeRatio: number; // Min 1.5
}

// Features:
- Portfolio verification process
- Document upload (optional)
- Exchange API verification
- Historical performance validation
- Badge system (Verified, Elite, Master)
- Verification levels (Bronze, Silver, Gold, Platinum)
```

### 9. Social Trading
```typescript
// Features:
- Browse top trader portfolios
- Trader profile pages with stats
- One-click copy trading
- Auto-sync portfolio changes
- Follow/unfollow traders
- Transparency scores
- Performance history
- Risk ratings
- Notification on trader actions
- Copy limits based on subscription tier
```

### 10. Gamification System
```typescript
// Database Schema:
interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  criteria: any;
  reward: number; // points or crypto
}

interface UserProgress {
  userId: string;
  level: number;
  xp: number;
  achievements: string[];
  badges: string[];
  streak: number;
  totalTrades: number;
}

// Features:
- Achievement system (First Trade, 10x Gain, 100-day Streak, etc.)
- Badge collection
- User levels (1-100)
- XP system
- Daily/weekly/monthly challenges
- Leaderboards (Global, Country, Friends)
- Trading streaks
- Rewards in crypto
- Season passes
- Referral bonuses
```

### 11. Smart Alert System
```typescript
// Alert Types:
interface Alert {
  type: 'price' | 'whale' | 'news' | 'rebalance' | 'custom';
  condition: {
    asset: string;
    operator: '>' | '<' | '=' | 'between';
    value: number | [number, number];
  };
  notification: {
    email: boolean;
    sms: boolean;
    push: boolean;
    inApp: boolean;
  };
  active: boolean;
}

// Features:
- Price target alerts
- Percentage change alerts
- Volume alerts
- Whale movement alerts
- News keyword alerts
- Portfolio rebalancing reminders
- Tax deadline reminders
- Custom conditions with AND/OR logic
- Alert history
- Snooze/disable options
```

### 12. Tax Calculator
```typescript
// Features:
- Auto-import transactions from exchanges
- Calculate capital gains/losses
- Support multiple jurisdictions (US, EU, Asia)
- FIFO/LIFO/HIFO methods
- Short-term vs long-term gains
- Generate tax reports
- Export for accountant (CSV, PDF)
- Tax optimization suggestions
- Historical tax reports
- Estimated quarterly taxes
```

### 13. Subscription & Pricing
```typescript
// Pricing Tiers:
interface SubscriptionPlan {
  name: 'Free' | 'Weekly' | 'Monthly' | 'Yearly';
  price: 0 | 2 | 6 | 50;
  discountedPrice?: 5.40 | 40; // First month/year discount
  features: string[];
  limits: {
    aiChats: number;
    alerts: number;
    portfolios: number;
    clanMemberships: number;
  };
}

// Features:
- Stripe integration
- Free tier with limitations
- 10% discount on first month ($5.40)
- 20% discount on first year ($40)
- Automatic subscription management
- Upgrade/downgrade flows
- Invoice generation
- Payment history
- Referral discounts (3 referrals = 1 month free)
```

### 14. Referral Program
```typescript
// Features:
- Unique referral codes per user
- 20% recurring commission on referrals
- Referral dashboard with analytics
- Track clicks, signups, conversions
- Commission payout system
- Tiered rewards (Bronze/Silver/Gold/Platinum)
- Leaderboard for top referrers
- Marketing materials (banners, links)
```

### 15. Developer API
```typescript
// Endpoints to expose:
GET /api/v1/portfolio/{id}
GET /api/v1/market/prices
GET /api/v1/market/sentiment
POST /api/v1/portfolio/transaction
GET /api/v1/alerts
POST /api/v1/alerts
WebSocket /api/v1/stream/prices

// Features:
- RESTful API with OpenAPI/Swagger docs
- WebSocket for real-time data
- API key management
- Rate limiting (tiered by subscription)
- Usage analytics
- SDKs (JavaScript, Python)
- Webhooks for events
- Sandbox environment
```

---

## Database Schema (Prisma)

```prisma
// User & Authentication
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  passwordHash  String
  name          String?
  avatar        String?
  subscription  Subscription?
  portfolios    Portfolio[]
  clanMemberships ClanMember[]
  alerts        Alert[]
  achievements  UserAchievement[]
  twoFactorSecret String?
  emailVerified DateTime?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
}

model Subscription {
  id        String   @id @default(cuid())
  userId    String   @unique
  user      User     @relation(fields: [userId], references: [id])
  plan      String   // 'free', 'weekly', 'monthly', 'yearly'
  status    String   // 'active', 'cancelled', 'expired'
  stripeCustomerId String?
  stripeSubscriptionId String?
  currentPeriodEnd DateTime?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

// Portfolio
model Portfolio {
  id          String   @id @default(cuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  name        String
  description String?
  isPublic    Boolean  @default(false)
  transactions Transaction[]
  holdings    Holding[]
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Transaction {
  id          String   @id @default(cuid())
  portfolioId String
  portfolio   Portfolio @relation(fields: [portfolioId], references: [id])
  type        String   // 'buy', 'sell', 'transfer'
  asset       String
  amount      Float
  price       Float
  fee         Float    @default(0)
  timestamp   DateTime
  exchange    String?
  notes       String?
  createdAt   DateTime @default(now())
}

model Holding {
  id          String   @id @default(cuid())
  portfolioId String
  portfolio   Portfolio @relation(fields: [portfolioId], references: [id])
  asset       String
  amount      Float
  avgBuyPrice Float
  currentPrice Float?
  lastUpdated DateTime @default(now())
  
  @@unique([portfolioId, asset])
}

// Clans
model Clan {
  id          String   @id @default(cuid())
  name        String   @unique
  slug        String   @unique
  logo        String?
  description String?
  maxMembers  Int      @default(20)
  leaderId    String
  isPublic    Boolean  @default(true)
  members     ClanMember[]
  messages    ClanMessage[]
  settings    Json?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model ClanMember {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  clanId    String
  clan      Clan     @relation(fields: [clanId], references: [id])
  role      String   // 'Leader', 'Co-Leader', 'Elite Member', 'Member'
  ranking   Int?
  joinedAt  DateTime @default(now())
  
  @@unique([userId, clanId])
}

model ClanMessage {
  id        String   @id @default(cuid())
  clanId    String
  clan      Clan     @relation(fields: [clanId], references: [id])
  userId    String
  content   String
  type      String   @default("text") // 'text', 'image', 'system'
  createdAt DateTime @default(now())
}

// Verification
model Verification {
  id        String   @id @default(cuid())
  userId    String   @unique
  status    String   // 'pending', 'approved', 'rejected'
  level     String   // 'Bronze', 'Silver', 'Gold', 'Platinum'
  criteria  Json     // Store verification criteria results
  documents String[] // URLs to uploaded documents
  reviewedBy String?
  reviewedAt DateTime?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

// Alerts
model Alert {
  id          String   @id @default(cuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  type        String
  asset       String?
  condition   Json
  notification Json
  active      Boolean  @default(true)
  lastTriggered DateTime?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

// Gamification
model Achievement {
  id          String   @id @default(cuid())
  name        String   @unique
  description String
  icon        String
  rarity      String
  criteria    Json
  reward      Int
  createdAt   DateTime @default(now())
}

model UserAchievement {
  id            String   @id @default(cuid())
  userId        String
  user          User     @relation(fields: [userId], references: [id])
  achievementId String
  unlockedAt    DateTime @default(now())
  
  @@unique([userId, achievementId])
}

// API Keys
model ApiKey {
  id        String   @id @default(cuid())
  userId    String
  name      String
  key       String   @unique
  active    Boolean  @default(true)
  lastUsed  DateTime?
  createdAt DateTime @default(now())
}

// Referrals
model Referral {
  id          String   @id @default(cuid())
  referrerId  String
  refereeId   String?
  code        String   @unique
  status      String   // 'pending', 'completed'
  commission  Float    @default(0)
  createdAt   DateTime @default(now())
}
```

---

## API Endpoints Structure

```typescript
// Authentication
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/refresh
POST   /api/auth/forgot-password
POST   /api/auth/reset-password
POST   /api/auth/verify-email
GET    /api/auth/me
POST   /api/auth/2fa/setup
POST   /api/auth/2fa/verify
POST   /api/auth/2fa/disable

// User
GET    /api/user/profile
PATCH  /api/user/profile
GET    /api/user/settings
PATCH  /api/user/settings
POST   /api/user/avatar

// Portfolio
GET    /api/portfolios
POST   /api/portfolios
GET    /api/portfolios/:id
PATCH  /api/portfolios/:id
DELETE /api/portfolios/:id
POST   /api/portfolios/:id/transactions
GET    /api/portfolios/:id/transactions
GET    /api/portfolios/:id/performance
GET    /api/portfolios/:id/analytics

// Market Data
GET    /api/market/prices
GET    /api/market/prices/:symbol
GET    /api/market/historical/:symbol
GET    /api/market/trending
GET    /api/market/sentiment
GET    /api/market/news
GET    /api/market/whales

// AI Assistant
POST   /api/ai/chat
POST   /api/ai/voice
GET    /api/ai/suggestions
POST   /api/ai/analyze-portfolio

// Clans
GET    /api/clans
POST   /api/clans
GET    /api/clans/:id
PATCH  /api/clans/:id
DELETE /api/clans/:id
POST   /api/clans/:id/join
POST   /api/clans/:id/leave
GET    /api/clans/:id/members
POST   /api/clans/:id/invite
GET    /api/clans/:id/messages
POST   /api/clans/:id/messages
GET    /api/clans/leaderboard

// Verification
POST   /api/verification/apply
GET    /api/verification/status
POST   /api/verification/documents

// Alerts
GET    /api/alerts
POST   /api/alerts
PATCH  /api/alerts/:id
DELETE /api/alerts/:id

// Subscription
GET    /api/subscription
POST   /api/subscription/checkout
POST   /api/subscription/upgrade
POST   /api/subscription/cancel
POST   /api/subscription/webhook (Stripe)

// Referrals
GET    /api/referrals
POST   /api/referrals/generate
GET    /api/referrals/stats

// Calculators
POST   /api/calculators/roi
POST   /api/calculators/compounding
POST   /api/calculators/tax

// WebSocket Events
connect: authentication
portfolio:update
market:price
alert:triggered
clan:message
notification:new
```

---

## Frontend Component Structure

```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   ├── register/
│   │   └── forgot-password/
│   ├── (dashboard)/
│   │   ├── dashboard/
│   │   ├── portfolio/
│   │   ├── market/
│   │   ├── clans/
│   │   ├── social/
│   │   ├── alerts/
│   │   └── settings/
│   ├── api/
│   └── layout.tsx
├── components/
│   ├── ui/ (shadcn components)
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   ├── ai/
│   │   ├── FloatingAIAssistant.tsx
│   │   ├── VoiceInput.tsx
│   │   └── ChatInterface.tsx
│   ├── portfolio/
│   │   ├── PortfolioCard.tsx
│   │   ├── PortfolioChart.tsx
│   │   ├── TransactionList.tsx
│   │   └── AddTransaction.tsx
│   ├── market/
│   │   ├── PriceChart.tsx
│   │   ├── MarketOverview.tsx
│   │   ├── TrendingCoins.tsx
│   │   └── SentimentGauge.tsx
│   ├── clan/
│   │   ├── ClanCard.tsx
│   │   ├── ClanChat.tsx
│   │   ├── ClanMembers.tsx
│   │   └── CreateClan.tsx
│   ├── calculators/
│   │   ├── ROICalculator.tsx
│   │   ├── CompoundingCalculator.tsx
│   │   └── TaxCalculator.tsx
│   └── gamification/
│       ├── AchievementBadge.tsx
│       ├── Leaderboard.tsx
│       └── ProgressBar.tsx
├── lib/
│   ├── api.ts
│   ├── websocket.ts
│   ├── voice.ts
│   └── utils.ts
├── hooks/
│   ├── useAuth.ts
│   ├── usePortfolio.ts
│   ├── useMarketData.ts
│   ├── useAI.ts
│   └── useWebSocket.ts
├── store/
│   ├── authStore.ts
│   ├── portfolioStore.ts
│   └── uiStore.ts
└── types/
    └── index.ts
```

---

## Implementation Phases

### Phase 1: Foundation (Weeks 1-2)
- [ ] Setup Next.js project with TypeScript
- [ ] Configure Tailwind CSS and shadcn/ui
- [ ] Setup backend Express server
- [ ] Configure PostgreSQL and Prisma
- [ ] Implement authentication (register, login, JWT)
- [ ] Setup 2FA with TOTP
- [ ] Create basic dashboard layout
- [ ] Setup Redis for caching

### Phase 2: Core Features (Weeks 3-4)
- [ ] Portfolio management (CRUD)
- [ ] Transaction tracking
- [ ] Real-time price data integration (Binance API)
- [ ] Basic market charts (TradingView widget)
- [ ] Investment calculators (ROI, Compounding)
- [ ] User profile and settings

### Phase 3: AI Assistant (Weeks 5-6)
- [ ] Floating AI robot component
- [ ] Speech-to-text integration (Whisper API)
- [ ] Text-to-speech integration
- [ ] GPT-4 integration for conversations
- [ ] Context-aware response system
- [ ] Multi-language support
- [ ] Voice activation

### Phase 4: Social Features (Weeks 7-8)
- [ ] Clan system (create, join, manage)
- [ ] Clan chat (Socket.io)
- [ ] Member roles and rankings
- [ ] Verification system
- [ ] Social trading (copy portfolios)
- [ ] User profiles

### Phase 5: Advanced Features (Weeks 9-10)
- [ ] Whale tracking system
- [ ] Sentiment analysis
- [ ] Smart alert system
- [ ] Tax calculator
- [ ] Gamification (achievements, badges)
- [ ] Leaderboards

### Phase 6: Monetization (Weeks 11-12)
- [ ] Stripe integration
- [ ] Subscription tiers
- [ ] Payment flows
- [ ] Referral program
- [ ] Developer API
- [ ] API documentation

### Phase 7: Polish & Launch (Weeks 13-14)
- [ ] Responsive design optimization
- [ ] Performance optimization
- [ ] Security audit
- [ ] Testing (unit, integration, e2e)
- [ ] SEO optimization
- [ ] Analytics integration
- [ ] Production deployment

---

## Security Checklist

- [ ] Input validation on all endpoints
- [ ] SQL injection prevention (Prisma ORM)
- [ ] XSS protection
- [ ] CSRF tokens
- [ ] Rate limiting on API endpoints
- [ ] Secure password hashing (bcrypt)
- [ ] JWT token expiration and refresh
- [ ] 2FA enforcement for sensitive actions
- [ ] API key encryption
- [ ] HTTPS only
- [ ] Content Security Policy headers
- [ ] CORS configuration
- [ ] DDoS protection
- [ ] Regular security updates
- [ ] Audit logging
- [ ] GDPR compliance

---

## Performance Optimization

- [ ] Database query optimization
- [ ] Redis caching strategy
- [ ] CDN for static assets
- [ ] Image optimization (Next.js Image)
- [ ] Lazy loading components
- [ ] Code splitting
- [ ] Server-side rendering for SEO
- [ ] WebSocket connection pooling
- [ ] API response compression
- [ ] Database indexing
- [ ] Pagination for large datasets
- [ ] Debouncing API calls

---

## Testing Strategy

```typescript
// Unit Tests (Jest + React Testing Library)
- Component rendering tests
- Utility function tests
- API endpoint tests
- Store/state management tests

// Integration Tests
- Authentication flow
- Portfolio CRUD operations
- Real-time features (WebSocket)
- Payment processing

// E2E Tests (Playwright)
- Complete user registration flow
- Portfolio creation and management
- Clan creation and joining
- Subscription upgrade
- AI assistant interaction

// Load Testing (k6)
- Concurrent user simulation
- API endpoint stress testing
- WebSocket connection limits
```

---

## Monitoring & Analytics

```typescript
// Error Tracking: Sentry
- Frontend error monitoring
- Backend error logging
- Performance monitoring
- User session replay

// Analytics: PostHog
- User behavior tracking
- Feature usage analytics
- Funnel analysis
- A/B testing setup

// Logging: Winston
- Application logs
- API request logs
- Security events
- Performance metrics

// Uptime Monitoring: Uptime Robot
- API endpoint monitoring
- WebSocket availability
- Database connection health
```

---

## Deployment Strategy

```yaml
# Vercel (Frontend)
- Next.js automatic deployment
- Preview deployments for PRs
- Edge functions for API routes
- Environment variables management

# Railway/AWS (Backend)
- Docker containerization
- Auto-scaling configuration
- Blue-green deployment
- Database backups

# Cloudflare (CDN & DNS)
- Static asset caching
- DDoS protection
- Global CDN
- SSL certificates
```

---

## Environment Variables

```env
# Database
DATABASE_URL=postgresql://user:pass@host:5432/octagon_capital
REDIS_URL=redis://host:6379

# Authentication
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
NEXTAUTH_SECRET=your-nextauth-secret
NEXTAUTH_URL=https://octagon.capital

# APIs
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
BINANCE_API_KEY=...
BINANCE_API_SECRET=...
COINGECKO_API_KEY=...

# Payment
STRIPE_SECRET_KEY=sk_live_...
STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Voice
ELEVENLABS_API_KEY=...
WHISPER_API_KEY=...

# Notifications
SENDGRID_API_KEY=...
TWILIO_ACCOUNT_SID=...
TWILIO_AUTH_TOKEN=...

# Monitoring
SENTRY_DSN=...
POSTHOG_API_KEY=...

# AWS
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=octagon-uploads
```

---

## Documentation Requirements

```markdown
# Create comprehensive docs for:

1. API Documentation (Swagger/OpenAPI)
   - All endpoints with examples
   - Authentication flows
   - Rate limits
   - Error codes

2. User Guide
   - Getting started
   - Feature tutorials
   - FAQ
   - Video walkthroughs

3. Developer Documentation
   - Setup instructions
   - Architecture overview
   - Contributing guidelines
   - API integration guide

4. Deployment Guide
   - Environment setup
   - Database migrations
   - CI/CD pipeline
   - Monitoring setup
```

---

## Success Metrics

```typescript
// Track these KPIs:
- User registrations (daily/weekly/monthly)
- Free to premium conversion rate
- Average subscription length
- Clan creation and participation rate
- AI assistant usage frequency
- Portfolio creation rate
- Social trading adoption
- API usage (for developer tier)
- Referral conversion rate
- User retention (7-day, 30-day, 90-day)
- Average session duration
- Feature adoption rates
```

---

## Additional Considerations

### Localization (i18n)
```typescript
// Setup next-intl for:
- English (primary)
- Indonesian
- Chinese (Simplified)
- Japanese
- Spanish
- French
```

### Mobile App (Future Phase)
```typescript
// Consider React Native version:
- iOS and Android apps
- Push notifications
- Biometric authentication
- Offline mode
- Share extension
```

### Compliance
```typescript
// Ensure compliance with:
- GDPR (Europe)
- CCPA (California)
- KYC/AML regulations
- Securities regulations
- Tax reporting requirements
```

---

## Final Notes for Code Agent

1. **Code Quality**: Use TypeScript strictly, maintain 80%+ test coverage
2. **Documentation**: Comment complex logic, use JSDoc for functions
3. **Security First**: Never commit secrets, use environment variables
4. **Performance**: Profile and optimize critical paths
5. **Accessibility**: Follow WCAG 2.1 AA standards
6. **Mobile First**: Design responsive from the start
7. **Error Handling**: Graceful degradation, user-friendly messages
8. **Logging**: Comprehensive logging for debugging
9. **Monitoring**: Setup alerts for critical failures
10. **Scalability**: Design for 100k+ concurrent users

---

## Getting Started Command

```bash
# Initialize the project
npx create-next-app@latest octagon-capital --typescript --tailwind --app
cd octagon-capital

# Install dependencies
npm install @prisma/client zustand socket.io-client recharts axios date-fns
npm install -D prisma @types/node

# Setup Prisma
npx prisma init

# Start development
npm run dev
```

---

**This prompt provides a complete blueprint for building Octagon Capital. Start with Phase 1 and progress sequentially. Good luck! 🚀**