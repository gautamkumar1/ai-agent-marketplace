# Troubleshooting Guide - AI Agent Marketplace

## Quick Start

### 1. Access Login Page
- Go to `http://localhost:3000/login`
- You should see two demo account buttons

### 2. Login as Buyer
- Click "Login as Buyer" button
- Email: john@acmecorp.com
- You'll be redirected to `/dashboard`

### 3. Login as Seller
- Go back to `http://localhost:3000`
- Go to `http://localhost:3000/login`
- Click "Login as Seller" button
- Email: alice@techsolutions.com
- You'll be redirected to `/dashboard`

---

## Troubleshooting Issues

### Issue: Login Page Not Working

**Symptom:** Click buttons but nothing happens

**Solution:**
1. Check browser console for errors (F12)
2. Visit debug page: `http://localhost:3000/debug`
3. Click the quick login buttons there to test

### Issue: Can't See Wallet

**Symptom:** Wallet link not visible in navigation

**Solution:**
1. Make sure you're logged in
2. Header should show your email
3. Look for "Wallet" link in top navigation
4. Or visit directly: `http://localhost:3000/dashboard/wallet`

### Issue: Can't Create New Job

**Symptom:** "Create New Job" button doesn't work

**Solution:**
1. Must be logged in as a **Buyer** (not seller)
2. Click "Create New Job" button in Jobs tab
3. Or visit directly: `http://localhost:3000/dashboard/jobs/new`
4. Fill in the form and submit

### Issue: No Jobs Showing

**Symptom:** Dashboard shows 0 active jobs

**Solution:**
1. You must be logged in as **Buyer** (john@acmecorp.com)
2. Jobs are automatically loaded from dummy data
3. Go to `/dashboard` page
4. Look at "Active Jobs" section
5. If still empty, check debug page

### Issue: Wallet Not Showing Balance

**Symptom:** Wallet page shows no data

**Solution:**
1. Verify you're logged in
2. Visit `/dashboard/wallet`
3. Check the debug page at `/debug` to see if wallets are loaded
4. Balance should show: Buyer = $250,000, Seller = $125,000

---

## Test Everything Works

### Buyer User Flow (5 minutes)
1. Go to `http://localhost:3000/login`
2. Click "Login as Buyer"
3. On dashboard, see wallet balance: $250,000
4. Click "My Jobs" tab → see 3 jobs
5. Click "Create New Job" button → fill form → submit
6. Click "Negotiations" tab → see active deals
7. Go to `/dashboard/wallet` → see transactions
8. Go to `/dashboard/notifications` → see alerts

### Seller User Flow (5 minutes)
1. Go to `/login`
2. Click "Login as Seller"  
3. On dashboard, see wallet balance: $125,000
4. Click "Opportunities" → see 3 job opportunities
5. Click "Inventory" → see your services
6. Go to `/dashboard/wallet` → see earnings
7. Go to `/dashboard/notifications` → see alerts

---

## Debug Page

Visit `http://localhost:3000/debug` for:
- Quick login buttons
- See current user info
- Check if data is loaded (jobs, wallets, negotiations)
- Quick navigation to all pages

---

## All Available Routes

### Public Routes
- `/` - Home page
- `/login` - Login page
- `/debug` - Debug dashboard

### Protected Routes (Require Login)
- `/dashboard` - Main dashboard
- `/dashboard/jobs` - View/create jobs (Buyer)
- `/dashboard/jobs/new` - Create new job (Buyer)
- `/dashboard/jobs/[id]` - Job details
- `/dashboard/negotiations` - View negotiations
- `/dashboard/negotiations/[id]` - Negotiation details
- `/dashboard/wallet` - Wallet & transactions
- `/dashboard/notifications` - Notifications
- `/dashboard/opportunities` - Job opportunities (Seller)
- `/dashboard/inventory` - Inventory management (Seller)

---

## Dummy Data Summary

### Test User Accounts

**Buyer Account:**
- Email: john@acmecorp.com
- Wallet: $250,000
- Jobs: 3 active
- Negotiations: 1 active

**Seller Account:**
- Email: alice@techsolutions.com
- Wallet: $125,000
- Rating: 4.9 stars
- Completed: 58 jobs

### Sample Jobs
1. **Enterprise CRM System** - $50,000
2. **Mobile App Development** - $35,000
3. **Cloud Migration** - $75,000

### Sample Negotiations
- Round 1: $50,000
- Round 2: $48,000
- Round 3: $47,500 (Current offer)

### Transactions
- 8 sample transactions (deposits, escrow holds)
- Real payment flow simulation

---

## Common Errors & Fixes

| Error | Fix |
|-------|-----|
| "useApp must be used within AppProvider" | Make sure AppProvider wraps your app in layout.tsx |
| "Cannot read property 'id' of null" | User not logged in - redirect to /login |
| "Wallet not found" | User account doesn't have a walletId - check dummy-data.ts |
| "Jobs not loading" | Clear browser cache and refresh |
| "Redirect loop" | Check that dashboard layout redirects to /login when !currentUser |

---

## How to Add More Test Users

Edit `/lib/dummy-data.ts`:

```typescript
export const DEMO_USERS = {
  buyer: { ... },
  seller: { ... },
  // Add new user here
  buyer2: {
    id: 'buyer-2',
    email: 'newbuyer@company.com',
    role: 'buyer',
    country: 'US',
    currency: 'USD',
    language: 'en',
    createdAt: new Date(),
    agentId: 'agent-buyer-2',
    walletId: 'wallet-buyer-2',
  }
};
```

Then add wallet in WALLETS array:
```typescript
{
  id: 'wallet-buyer-2',
  userId: 'buyer-2',
  balance: 200000,
  escrowBalance: 0,
  dailySpent: 0,
  dailyLimit: 100000,
  perJobLimit: 80000,
}
```

---

## Still Having Issues?

1. **Clear Cache**: Ctrl+Shift+Delete (Clear browsing data)
2. **Hard Refresh**: Ctrl+Shift+R (Hard refresh page)
3. **Check Console**: F12 → Console tab → Look for red errors
4. **Debug Page**: Visit `/debug` page to verify data
5. **Reset All**: Logout and login fresh

---

## Need to Reset Application State?

Visit the debug page (`/debug`) and:
1. Click "Logout" button
2. Click "Login as Buyer" or "Login as Seller"
3. All state will be reset to dummy data
