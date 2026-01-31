# AgentMarket - Quick Start Guide

## Get Running in 30 Seconds

```bash
npm run dev
# Visit http://localhost:3000
```

## Demo Accounts

### Buyer Account
```
Email: john@acmecorp.com
Role: Buyer
Wallet: $250,000
Company: Acme Corporation
```

### Seller Account
```
Email: alice@techsolutions.com
Role: Seller
Wallet: $125,000
Company: Tech Solutions Inc
Rating: 4.9⭐
```

## Key Pages

| Page | Purpose |
|------|---------|
| `/` | Home & features showcase |
| `/login` | Demo login |
| `/dashboard` | Main dashboard (role-based) |
| `/dashboard/jobs` | All your jobs (buyer) |
| `/dashboard/negotiations` | Active negotiations |
| `/dashboard/wallet` | Wallet & transactions |
| `/dashboard/notifications` | Alerts & messages |
| `/dashboard/opportunities` | Job opportunities (seller) |
| `/dashboard/inventory` | Services & pricing (seller) |
| `/features` | Full features list |
| `/demo-data` | View all dummy data |

## Quick Workflows

### Buyer: View & Accept a Deal
1. Login as buyer
2. Go to `/dashboard`
3. Click "Enterprise CRM" job
4. See top 5 sellers
5. Click seller #1 (Tech Solutions, 98% match)
6. Go to negotiations
7. View offer: $47,500 (down from $50k)
8. Click "Accept"
9. View wallet with escrow hold

### Seller: Check Opportunities
1. Login as seller
2. Go to `/dashboard`
3. View "Matched Job Opportunities"
4. Click "Enterprise CRM" (ranked #1)
5. See your $72k offer (Cloud Migration job)
6. Continue negotiation or start new
7. Go to inventory tab
8. View your 4 services

### Negotiate a Deal
1. Go to `/dashboard/negotiations`
2. Click any negotiation
3. View full offer history
4. Submit counter-offer (enter new price)
5. See it added to history
6. Accept or reject offers

### Manage Wallet
1. Go to `/dashboard/wallet`
2. View balance, escrow, limits
3. View all transactions
4. Add funds (deposit)
5. See daily spending limit
6. Check per-job limits

## What's Working

### Jobs
- ✅ 3 active jobs with different statuses
- ✅ Top 5 sellers per job
- ✅ Full job details and requirements
- ✅ Job creation interface (UI ready)

### Negotiations
- ✅ 1 active negotiation (3 rounds)
- ✅ Full offer history
- ✅ Counter-offer submission
- ✅ Accept/reject functionality
- ✅ Round limits (max 5)

### Wallet
- ✅ Balance display ($250k buyer, $125k seller)
- ✅ Escrow holds ($50k, $48k)
- ✅ 8 transactions with history
- ✅ Daily/per-job limits
- ✅ Deposit functionality

### Notifications
- ✅ 5 sample notifications
- ✅ Unread count in header
- ✅ Mark as read
- ✅ Auto-generated on actions
- ✅ Quick action links

### Inventory (Seller)
- ✅ 4 service items
- ✅ Pricing information
- ✅ Stock quantities
- ✅ 2 pricing rules

## Demo Data

### Users
- 2 demo accounts (buyer + seller)
- 5 seller profiles
- All with realistic stats

### Jobs
- Enterprise CRM: $50k (open, 3 sellers)
- Mobile App: $35k (open, 1 seller)
- Cloud Migration: $75k (in progress, assigned)

### Negotiations
- 1 active: $50k → $48.5k → $47.5k
- 3 rounds completed (2 remaining)

### Wallets
- Buyer: $250k available, $50k escrow
- Seller: $125k available, $48k escrow

### Notifications
- 5 alerts (deals, negotiations, deadlines, approvals)
- 3 unread, 2 read

## File Structure

```
lib/
  ├── types.ts           ← All TypeScript types
  ├── context.tsx        ← Global state
  ├── dummy-data.ts      ← All dummy data
  └── utils.ts

components/
  ├── header.tsx         ← Navigation
  ├── buyer-dashboard.tsx
  ├── seller-dashboard.tsx
  └── ui/                ← shadcn components

app/
  ├── page.tsx           ← Home
  ├── login/
  ├── features/
  ├── demo-data/
  └── dashboard/
      ├── page.tsx
      ├── jobs/
      ├── negotiations/
      ├── wallet/
      ├── notifications/
      ├── opportunities/
      └── inventory/
```

## Common Actions

### View a Job's Top Sellers
```
/dashboard/jobs → Click job → See top 5 sellers with scores
```

### Start Negotiation
```
/dashboard/jobs/[id] → Click seller → Submit counter-offer
```

### Check Notifications
```
Click bell icon → 5 notifications → Click to view
```

### Add Wallet Funds
```
/dashboard/wallet → "Add Funds" tab → Enter amount → Submit
```

### View Transaction History
```
/dashboard/wallet → "Transaction History" tab → Scroll to see all
```

### Check Seller Opportunities
```
/dashboard/opportunities (as seller) → See matched jobs → Click to negotiate
```

### Manage Inventory
```
/dashboard/inventory (as seller) → View 4 services → See pricing rules
```

## Test Scenarios

### Test 1: Complete a Negotiation (2 min)
1. Login as buyer
2. Go to negotiations
3. View offer history
4. Submit counter ($46,000)
5. Accept offer
6. Check notification

### Test 2: Seller Responds (2 min)
1. Login as seller
2. View opportunities
3. Click "Enterprise CRM"
4. See ranking and match
5. Go to negotiations
6. Submit counter-offer

### Test 3: Wallet Operations (1 min)
1. Go to wallet
2. View balance and escrow
3. Add $10,000 deposit
4. View updated balance
5. Check transaction history

### Test 4: Notifications (1 min)
1. Click bell icon
2. See 5 notifications
3. Mark one as read
4. Check unread count changed
5. Click to navigate

## Feature Highlights

🎯 **Smart Matching**: Sellers ranked by price, rating, match score
💬 **AI Negotiation**: Autonomous agent negotiation with history
💰 **Safe Payments**: Escrow system with spending limits
📱 **Real-time**: Notifications auto-generate on actions
🔒 **Secure**: Transaction history and audit trails
📊 **Analytics**: Performance tracking and earnings

## Keyboard Shortcuts

- **`/dashboard`** - Main dashboard
- **`/dashboard/jobs`** - List jobs
- **`/dashboard/wallet`** - Wallet
- **`/dashboard/notifications`** - Alerts

## Troubleshooting

**Issue: Data not showing?**
- Refresh page
- Clear browser cache
- Check /demo-data page

**Issue: Buttons not working?**
- Check console for errors
- Ensure JavaScript enabled
- Try different browser

**Issue: Layout broken?**
- Zoom to 100%
- Try different screen size
- Clear CSS cache

## Support

- 📖 Full docs: `/README.md`
- 🏗️ Architecture: `/IMPLEMENTATION_GUIDE.md`
- 📊 Project details: `/PROJECT_SUMMARY.md`
- 🔍 View data: `/demo-data`

---

**Everything works with dummy data. Ready to add a real database!**
