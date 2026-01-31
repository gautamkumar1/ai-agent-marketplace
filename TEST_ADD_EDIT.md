# Quick Test Guide - Add/Edit Features

## 30-Second Setup

```bash
npm run dev
# Visit http://localhost:3000
```

## Test Add/Edit Inventory (2 minutes)

### Add Item:
1. Click "Login as Seller"
2. Dashboard → Inventory
3. Click "+ Add Item" button (top right)
4. Fill form:
   - Name: `Python Development`
   - Category: `Development` 
   - Description: `Python and Django services`
   - Price: `4500`
   - Quantity: `12`
5. Click "Add Service" button
6. Redirected to inventory - **NEW ITEM APPEARS!**
7. See notification about item added

### Edit Item:
1. Click "Edit" on any item card
2. Change price to `5000`
3. Change quantity to `15`
4. Click "Save Changes"
5. Redirected back - **ITEM UPDATED!**

### Delete Item:
1. Click "Edit" on item
2. Click "Delete" button (red)
3. Confirm deletion
4. Item removed from list

---

## Test Add/Edit Pricing Rules (2 minutes)

### Add Rule:
1. Scroll to "Pricing Rules" section
2. Click "+ Add Rule" button (top right)
3. Fill form:
   - Category: `Marketing`
   - Base Price: `3000`
   - Min Margin: `22`
   - Threshold: `12000`
   - Discount: `6`
4. Click "Add Pricing Rule"
5. **NEW RULE APPEARS** in list

### Edit Rule:
1. Click "Edit Rule" on any rule card
2. Change base price to `3500`
3. Change margin to `25`
4. Click "Save Changes"
5. **RULE UPDATED** in list

### Delete Rule:
1. Click "Edit Rule"
2. Click "Delete" button
3. Confirm deletion
4. Rule removed

---

## What's Working

✅ Add inventory items  
✅ Edit inventory items  
✅ Delete inventory items  
✅ Add pricing rules  
✅ Edit pricing rules  
✅ Delete pricing rules  
✅ Form validation  
✅ Real-time updates  
✅ Notifications on all actions  
✅ Delete confirmations  
✅ Cancel buttons  
✅ Loading states  
✅ Auto-redirect after save  

---

## Form Fields Reference

### Inventory Item
- Name (required) - Service name
- Category (required) - Development/Design/Marketing/Consulting/Support
- Description (required) - Textarea with details
- Base Price (required) - USD amount
- Quantity (required) - Available quantity
- Status - Active/Inactive

### Pricing Rule
- Category (required) - Same as above
- Base Price (required) - USD amount
- Min Margin (%) - Default 20%
- Threshold (required) - USD amount for discount
- Volume Discount (%) - Default 5%

---

## Expected Behavior

**When you add an item:**
- Form clears
- You're redirected to inventory page
- Item appears in grid
- Notification shows "Item Added"

**When you edit:**
- Fields pre-filled with current data
- Changes save
- Redirected to inventory
- Item updates in list

**When you delete:**
- Confirmation dialog appears
- Item removed on confirm
- Redirected to inventory
- Item no longer in list

---

## Debug Page

Visit `http://localhost:3000/debug` to:
- Quick login buttons
- Check current user
- Verify items loaded
- Check rules loaded

---

## Still Not Working?

1. **Check logged in as seller** - Must be seller role
2. **Check console** - Press F12, look for errors
3. **Refresh page** - Ctrl+R (data in memory)
4. **Check form fields** - All required fields must be filled
5. **Check browser** - Try different browser if issues

---

## Next: Database Integration

When ready to persist data:
1. Add Supabase/Neon integration
2. Replace context with database calls
3. Data survives page refresh
4. Multiple users supported
5. Real backups available

---

Done! All add/edit features are fully working!
