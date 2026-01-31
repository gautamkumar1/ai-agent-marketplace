# Quick Reference Card - AI Agent Marketplace

## 🚀 Start Here

```bash
npm run dev
# Visit http://localhost:3000
```

---

## 📋 Demo Accounts

### Buyer
- **Email:** john@acmecorp.com
- **Wallet:** $250,000
- **Rating:** 4.8 stars
- **Jobs:** 3 active

### Seller  
- **Email:** alice@techsolutions.com
- **Wallet:** $125,000
- **Rating:** 4.9 stars
- **Earned:** $245,000

---

## 🔗 All URLs

### Public
- `/` - Home
- `/login` - Login page

### Protected (Need Login)
- `/dashboard` - Main dashboard
- `/dashboard/jobs` - View jobs
- `/dashboard/jobs/new` - Create job
- `/dashboard/negotiations` - Active deals
- `/dashboard/wallet` - Wallet & transactions
- `/dashboard/notifications` - Alerts
- `/dashboard/opportunities` - Job matches (Seller)
- `/dashboard/inventory` - Services (Seller)

### Debug
- `/debug` - Test dashboard
- `/demo-data` - View dummy data

---

## ⚡ Common Tasks

### Login
1. Go to `/login`
2. Click "Login as Buyer" or "Seller"
3. Redirects to `/dashboard`

### View Wallet
1. Click "Wallet" in header
2. Or go to `/dashboard/wallet`
3. See balance & transactions

### Create Job
1. On dashboard, click "My Jobs"
2. Click "Create New Job"
3. Fill form & submit
4. Job created successfully

### View Negotiations
1. Click "Negotiations" in header
2. Or go to `/dashboard/negotiations`
3. See active deals with offers

### Check Notifications
1. Click 🔔 Bell icon
2. Or go to `/dashboard/notifications`
3. See all alerts

---

## 🛠️ Fixes Applied

| Issue | Status |
|-------|--------|
| Can't login | ✅ Fixed |
| Can't see wallet | ✅ Fixed |
| Can't create job | ✅ Fixed |
| Dashboard not protected | ✅ Fixed |

---

## 📊 Loaded Data

```
Users:         2 (buyer + seller)
Jobs:          3 active jobs
Wallets:       2 with balances
Negotiations:  1 active deal
Transactions:  8 entries
Notifications: 5 alerts
Sellers:       5+ profiles
```

---

## 🐛 Troubleshooting

**Login not working?**
→ Visit `/debug` → Use quick login buttons

**Can't see wallet?**
→ Make sure logged in → Check header navigation

**Job won't create?**
→ Fill all form fields → Check console for errors

**Dashboard redirects to login?**
→ Normal if not authenticated → Go to `/login` first

---

## 📁 Key Files

```
Context & Data:
  /lib/context.tsx
  /lib/dummy-data.ts
  /lib/types.ts

Pages:
  /app/dashboard/page.tsx
  /app/dashboard/jobs/new/page.tsx
  /app/dashboard/wallet/page.tsx
  /app/login/page.tsx

Components:
  /components/header.tsx
  /components/buyer-dashboard.tsx
  /components/seller-dashboard.tsx

Docs:
  /TROUBLESHOOTING.md
  /FIXES_APPLIED.md
  /SETUP_VERIFIED.md
```

---

## 💡 Quick Tips

1. **Hard Refresh:** Ctrl+Shift+R (clear cache)
2. **Debug Mode:** Visit `/debug`
3. **Check Console:** F12 → Console tab
4. **Test Payments:** Go to `/dashboard/wallet` → Add deposit
5. **Create Jobs:** Must be logged in as Buyer

---

## ✨ Features Working

- ✅ Authentication (demo login)
- ✅ Buyer dashboard with stats
- ✅ Seller dashboard with opportunities  
- ✅ Create & manage jobs
- ✅ View negotiations with offers
- ✅ Wallet with balance & transactions
- ✅ Notifications system
- ✅ Responsive design
- ✅ Role-based navigation

---

## 🎯 Test Workflow

### As Buyer (10 min)
1. Login as buyer → `/dashboard`
2. View wallet → $250,000 balance
3. View jobs → 3 active jobs
4. Create job → Fill form
5. View negotiations → See active deal
6. View notifications → See alerts

### As Seller (10 min)
1. Logout → `/login`
2. Login as seller
3. View opportunities → Job matches
4. View inventory → Services
5. View wallet → $125,000 earnings
6. View notifications

---

## 📞 Still Need Help?

1. Check `/TROUBLESHOOTING.md` (229 lines)
2. Check `/FIXES_APPLIED.md` (322 lines)
3. Visit `/debug` page
4. Review `/SETUP_VERIFIED.md` (292 lines)

---

## 🚀 Ready for Production?

Current state: **Demo with dummy data**

To go production:
1. Add database (Supabase/Neon)
2. Add real auth (Auth.js)
3. Add payments (Stripe)
4. Connect AI (Claude API)
5. Deploy to Vercel

All architecture ready! ✅

---

## One-Liner Commands

```bash
# Start dev server
npm run dev

# Quick debug
# Visit http://localhost:3000/debug

# Quick login (if stuck)
# Go to /debug → Click "Login as Buyer"

# View wallet immediately
# After login, click Wallet in header
```

---

**Last Updated:** January 31, 2026  
**Status:** All features working ✅  
**Demo Data:** Fully loaded ✅  
**Ready to use:** Yes ✅
