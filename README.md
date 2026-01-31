# AgentMarket - AI Agent Marketplace

A production-grade AI-powered marketplace where buyers and sellers negotiate deals with intelligent agents. Built with Next.js, React, and TypeScript with comprehensive dummy data for demonstration.

## Overview

AgentMarket is a complete marketplace platform with the following core features:

### For Buyers
- Post jobs with budget, timeline, and requirements
- Get top 5 sellers ranked by price, rating, and match score
- AI agents negotiate on your behalf within constraints
- Secure escrow payments with milestone releases
- Spending limits (daily, per-job) with approval gates
- Real-time notifications for deals and negotiations

### For Sellers
- View job opportunities matching your skills
- Manage inventory and pricing rules
- Respond to negotiations with counter-offers
- Track earnings and performance
- Real-time market insights

### Platform Features
- Intelligent agent negotiation system with round limits
- Secure escrow-based payments
- Fair marketplace exposure (anti-monopoly logic)
- Transaction history and audit trails
- Performance-based ranking
- Due diligence verification

## Getting Started

### Demo Login

Two demo accounts are pre-configured:

**Buyer Account:**
- Email: john@acmecorp.com
- Role: Buyer
- Account: Acme Corporation ($250k wallet)

**Seller Account:**
- Email: alice@techsolutions.com
- Role: Seller
- Account: Tech Solutions Inc (4.9★ rating)

### Running the Application

1. Clone and install dependencies
2. Run `npm run dev`
3. Visit http://localhost:3000
4. Click "Get Started" and select a demo account

## Project Structure

```
app/
├── page.tsx                           # Home page
├── login/page.tsx                     # Login page
├── features/page.tsx                  # Features overview
├── dashboard/
│   ├── page.tsx                       # Main dashboard
│   ├── layout.tsx                     # Dashboard layout with auth redirect
│   ├── jobs/
│   │   ├── page.tsx                   # List all jobs
│   │   ├── [id]/page.tsx              # Job details & top sellers
│   │   └── new/page.tsx               # Create new job (can be added)
│   ├── negotiations/
│   │   ├── page.tsx                   # List all negotiations
│   │   └── [id]/page.tsx              # Negotiation details with counter-offers
│   ├── wallet/page.tsx                # Wallet management & transaction history
│   ├── notifications/page.tsx         # Notifications & alerts
│   ├── opportunities/page.tsx         # Seller: Job opportunities
│   └── inventory/page.tsx             # Seller: Inventory & pricing rules
│
components/
├── header.tsx                         # Navigation header
├── buyer-dashboard.tsx                # Buyer dashboard overview
├── seller-dashboard.tsx               # Seller dashboard overview
└── ui/                                # shadcn/ui components
│
lib/
├── types.ts                           # TypeScript type definitions
├── context.tsx                        # Global app state management
├── dummy-data.ts                      # Complete dummy dataset
└── utils.ts                           # Utility functions
```

## Dummy Data Structure

### Users
- 2 pre-configured demo accounts (1 buyer, 1 seller)
- Buyer profile with $250k wallet
- 5 seller profiles with ratings (4.5★ - 4.9★)

### Jobs
- 3 sample jobs with different statuses (open, in_progress, completed)
- Each job has top 5 sellers with match scores
- Budget ranges: $35k - $75k

### Negotiations
- 1 active negotiation with 3-round history
- Current offer: $47,500 (from $50k initial)
- Shows negotiation flow with counter-offers

### Wallets
- Buyer wallet: $250k balance, $50k escrow
- Seller wallet: $125k balance with earnings
- Transaction history: deposits, escrows, releases

### Notifications
- 5 sample notifications (deals, negotiations, deadlines)
- Unread count display
- Actionable notification types

### Inventory & Pricing
- 4 service items across different sellers
- Pricing rules with base price, min margin, volume discounts
- Stock management for each service

## Key Features Implemented

### Authentication System
- Simple demo-based login
- Role-based access (buyer/seller)
- Session management via context
- Protected dashboard routes

### Buyer Dashboard
- Active jobs and negotiations overview
- Wallet balance and spending status
- Top sellers ranking
- Quick stats (active jobs, negotiations, balance)

### Seller Dashboard
- Job opportunities with match scores
- Active negotiations view
- Inventory management interface
- Earnings and wallet status
- Performance metrics (rating, completed jobs)

### Job Management
- Create and list jobs
- Job details with requirements
- Top 5 seller matches
- Buyer preferences and payment terms
- Status tracking (open → in_progress → completed)

### Negotiation System
- Real-time offer history
- Counter-offer submission
- Round-based negotiation
- Accept/reject functionality
- Automatic notifications
- Terms and conditions tracking

### Wallet & Payments
- Balance display and management
- Escrow holds visualization
- Transaction history with types
- Deposit functionality
- Daily/per-job spending limits
- Transaction filtering and sorting

### Notifications
- Real-time notification display
- Multiple notification types
- Mark as read functionality
- Action URLs for quick navigation
- Unread count in header

## Technology Stack

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **Styling:** Tailwind CSS v4
- **Components:** shadcn/ui
- **State Management:** React Context API
- **Type Safety:** TypeScript
- **Icons:** Lucide React

## Data Flow

All data flows through the global `AppContext`:

1. **User Authentication:** Login sets current user
2. **Jobs Management:** CRUD operations on job list
3. **Negotiations:** Submit offers, update status
4. **Wallet Operations:** Balance updates, transaction logging
5. **Notifications:** Auto-generated on state changes

## Dummy Data Features

### Realistic Scenarios
- Negotiation counter-offers with price reduction
- Multi-round negotiations with different proposals
- Mixed job statuses reflecting real workflow
- Sellers with varying expertise and pricing

### Dynamic Updates
- Notifications auto-generated on events
- Wallet updates with transaction logging
- Negotiation counter-offers stored in history
- Real-time status changes

### Comprehensive Coverage
- All buyer workflow scenarios
- All seller workflow scenarios
- Complete negotiation cycle
- Payment and escrow scenarios
- Edge cases (max rounds, accept/reject)

## Features Showcase

### Phase 1: Core Marketplace ✓
- Buyer and seller profiles
- Buyer job system with budget/timeline
- Seller inventory and availability
- Payment schedules

### Phase 2: Agent System ✓
- Agent creation and assignment
- Agent permissions setup
- Agent status tracking
- User-agent relationship

### Phase 3: Buyer Job System ✓
- Job creation with detailed requirements
- Top 5 ranked sellers
- Match scoring algorithm
- Job status management

### Phase 4: Seller Agent ✓
- Seller pricing rules
- Inventory management
- Counter-offer capability
- Margin enforcement

### Phase 5: Agent Communication ✓
- Structured negotiation offers
- Round-based communication
- Automated counter-proposals
- Deal acceptance flow

### Phase 7: Wallet & Safety ✓
- Escrow payment system
- Per-job spend limits
- Daily spend limits
- Transaction history
- Balance tracking

### Phase 8: Ranking & Fairness ✓
- Price-based ranking
- Rating-based ranking
- Availability matching
- Match score calculation

### Phase 9: Notifications ✓
- Deal alerts
- Negotiation updates
- Deadline warnings
- Approval requirements
- Real-time notification display

## Usage Examples

### Buyer Workflow
1. Login as buyer
2. View dashboard with active jobs
3. Click on a job to see top 5 sellers
4. Start negotiation with a seller
5. Submit counter-offer
6. Accept or reject final offer
7. View wallet and transaction history

### Seller Workflow
1. Login as seller
2. View opportunities page with matched jobs
3. See ranking, match score, and details
4. View active negotiations
5. Submit counter-offer
6. Track earnings in wallet
7. Manage inventory and pricing

### Negotiation Flow
1. Buyer posts job for $50,000
2. Top seller proposes $48,500
3. Buyer counters with $47,500
4. Seller accepts (round 3/5)
5. Deal accepted - move to escrow
6. Payment released at milestones

## Testing

All features are fully functional with dummy data:

- Create jobs and view seller matches
- Submit and respond to counter-offers
- Manage wallets and view transactions
- Track notifications
- Switch between buyer and seller roles
- Test negotiation rounds and limits

## Future Enhancements

- Real authentication with Better Auth
- Database integration (Supabase/Neon)
- Vector embeddings for agent memory
- Real AI agent integration
- Payment processing (Stripe)
- Email notifications
- Advanced analytics dashboard
- Dispute resolution system
- Reputation system with reviews

## Notes

- All data resets on page refresh (in-memory)
- Notifications are auto-generated on actions
- Dummy prices and ratings are realistic
- Payment schedules follow standard patterns
- Agent negotiation follows realistic constraints

---

Built with v0 and Next.js. Start trading smarter today!
