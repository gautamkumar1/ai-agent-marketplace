# Getting Started - AI Agent Marketplace

## 🎯 Start in 30 Seconds

```bash
npm run dev
```

Then open: **http://localhost:3000**

---

## 🔐 Login (Choose Your Role)

### Buyer Account
```
Email: john@acmecorp.com
Password: (any - demo login)
Wallet: $250,000
```

### Seller Account
```
Email: alice@techsolutions.com
Password: (any - demo login)
Wallet: $125,000
```

**👉 Just click the button - no password needed!**

---

## 📊 What You'll See

### Buyer Dashboard Shows:
- **3 Active Jobs** with $35k-$75k budgets
- **Top Sellers** matched for each job
- **1 Active Negotiation** with counter offers
- **Wallet Balance** showing $250,000
- **Transaction History** with 8 entries

### Seller Dashboard Shows:
- **3 Job Opportunities** you can bid on
- **Your Services** in inventory
- **4.9 Star Rating** with 58 completed jobs
- **Wallet Balance** showing $125,000
- **Earnings History**

---

## 🚀 First Things to Try

### 1️⃣ View Your Wallet
After login → Click **"Wallet"** in header

```
Available: $250,000 (buyer) or $125,000 (seller)
Escrow: Funds held for current deals
Transactions: See all payment history
Limits: Daily max and per-job max
```

### 2️⃣ Create a New Job (Buyer Only)
Dashboard → Click **"Create New Job"**

```
✓ Enter job title
✓ Add description
✓ Set budget ($5k-$500k)
✓ Set timeline (7-180 days)
✓ Add required skills
✓ Submit!
```

### 3️⃣ View Job Opportunities (Seller Only)
Dashboard → Click **"Opportunities"**

```
✓ See all posted jobs
✓ View match scores
✓ See seller requirements
✓ Check pay rates
```

### 4️⃣ Manage Negotiations
Dashboard → Click **"Negotiations"**

```
✓ See active deal rounds
✓ View offer history
✓ Submit counter offers
✓ Accept or reject
```

---

## 🗺️ Navigation Map

```
Home Page (/)
    ↓
Login Page (/login)
    ↓ [Choose Role]
    ├── Buyer Dashboard (/dashboard)
    │   ├── My Jobs (/dashboard/jobs)
    │   │   └── Create Job (/dashboard/jobs/new)
    │   ├── Negotiations (/dashboard/negotiations)
    │   ├── Wallet (/dashboard/wallet)
    │   └── Notifications (/dashboard/notifications)
    │
    └── Seller Dashboard (/dashboard)
        ├── Opportunities (/dashboard/opportunities)
        ├── Inventory (/dashboard/inventory)
        ├── Wallet (/dashboard/wallet)
        └── Notifications (/dashboard/notifications)

Debug & Help:
  ├── Debug Page (/debug)
  ├── Demo Data (/demo-data)
  └── Features (/features)
```

---

## 💾 Sample Data Already Loaded

### Your Test Account Has:

**Buyer (john@acmecorp.com)**
- Wallet: $250,000
- Rating: 4.8 stars
- Completed: 24 jobs
- Active: 3 jobs
- Active: 1 negotiation

**Seller (alice@techsolutions.com)**
- Wallet: $125,000  
- Rating: 4.9 stars
- Completed: 58 jobs
- Services: 4 items
- Opportunities: 3 matches

### Jobs Available:
1. **Enterprise CRM** - $50,000 budget
2. **Mobile App** - $35,000 budget
3. **Cloud Migration** - $75,000 budget

### Negotiations:
- Round 1: $50,000
- Round 2: $48,000
- Round 3: $47,500 (Current)

---

## 🆘 Quick Troubleshooting

### Problem: Login page shows but buttons don't work
**Solution:**
1. Go to `/debug` page
2. Click "Login as Buyer" button there
3. That will definitely work

### Problem: Can't see wallet
**Solution:**
1. Make sure you're logged in
2. Look in top header for "Wallet" link
3. Or go directly: `http://localhost:3000/dashboard/wallet`

### Problem: Create job button does nothing
**Solution:**
1. Must be logged in as **Buyer**
2. Go to `/dashboard/jobs/new`
3. Fill all fields (title, budget, timeline, skills)
4. Click Submit

### Problem: Nothing showing up
**Solution:**
1. Hard refresh: **Ctrl+Shift+R**
2. Clear browser cache
3. Try incognito/private window
4. Check console (F12) for errors

---

## 📱 Mobile & Desktop

✅ **Fully responsive design**
- Desktop: Full navigation
- Tablet: Adaptive layout
- Mobile: Hamburger menu

---

## 🎓 Learn More

For detailed info, see:

| File | Purpose |
|------|---------|
| `/TROUBLESHOOTING.md` | Common issues & fixes |
| `/QUICK_REFERENCE.md` | Quick lookup guide |
| `/SETUP_VERIFIED.md` | Feature verification |
| `/README.md` | Complete documentation |

---

## ✨ All Features Working

- ✅ Login & Authentication
- ✅ Buyer Dashboard
- ✅ Seller Dashboard
- ✅ Create Jobs
- ✅ View Negotiations
- ✅ Wallet & Transactions
- ✅ Notifications
- ✅ Job Opportunities
- ✅ Inventory Management
- ✅ Mobile Responsive

---

## 🎯 Test Workflows

### Complete Buyer Flow (5 min)
```
1. Go to /login
2. Click "Login as Buyer"
3. See dashboard with stats
4. Click "My Jobs" → see 3 jobs
5. Click "Create New Job" → fill form → submit
6. Click "Wallet" → see $250k balance
7. Click notifications icon → see 5 alerts
```

### Complete Seller Flow (5 min)
```
1. Logout (click icon)
2. Go to /login
3. Click "Login as Seller"
4. See dashboard
5. Click "Opportunities" → see job matches
6. Click "Inventory" → see your services
7. Click "Wallet" → see $125k earnings
```

### Test Negotiations (3 min)
```
1. As buyer, go to Negotiations
2. See active deal at round 3
3. View offer history
4. Submit counter offer
5. See new round created
6. Accept or reject
```

---

## 🔗 Useful Links

### Direct Access
- Home: `http://localhost:3000`
- Login: `http://localhost:3000/login`
- Dashboard: `http://localhost:3000/dashboard`
- Wallet: `http://localhost:3000/dashboard/wallet`
- Debug: `http://localhost:3000/debug`

### Quick Commands
```
# Start dev server
npm run dev

# Go to debug page if stuck
# Visit: http://localhost:3000/debug
# Use quick login buttons

# Need to see all data?
# Visit: http://localhost:3000/demo-data
```

---

## 💡 Pro Tips

1. **Stuck on login?** → Visit `/debug` for quick buttons
2. **Want to test buyer and seller?** → Logout button in header
3. **Create multiple jobs?** → Each generates unique ID
4. **Test wallet deposits?** → Go to wallet page, add amount
5. **Check all notifications?** → Click bell icon or visit notifications page

---

## 🚀 Ready?

### Start Now:
```bash
npm run dev
# Visit http://localhost:3000/login
# Click "Login as Buyer"
# Explore everything!
```

### If You Get Stuck:
1. Check `/TROUBLESHOOTING.md`
2. Visit `/debug` page
3. Review `/QUICK_REFERENCE.md`

---

## 📋 Checklist

When you start:
- [ ] Run `npm run dev`
- [ ] Visit `http://localhost:3000/login`
- [ ] Click "Login as Buyer"
- [ ] See dashboard load
- [ ] Click "Wallet" link
- [ ] See balance display
- [ ] Click "Create New Job"
- [ ] Fill form and submit
- [ ] See job in list
- [ ] Explore other features

**All checkmarks = Everything working! ✅**

---

## 🎉 You're All Set!

The application is fully functional and ready to explore. All features are working with realistic dummy data.

**Start:** `http://localhost:3000/login`  
**Next:** Click "Login as Buyer"  
**Enjoy:** Explore the complete marketplace!

---

**Need Help?** See `/TROUBLESHOOTING.md`  
**Want Details?** See `/README.md`  
**Quick Lookup?** See `/QUICK_REFERENCE.md`

Happy exploring! 🚀
