---
description: How to deploy Supabase Edge Functions and set secrets
---

### 1. Install Supabase CLI
Open PowerShell as Administrator and run:
```powershell
scoop bucket add supabase https://github.com/supabase/scoop-bucket.git
scoop install supabase
```
*Note: If you don't have Scoop, install it first via `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser; iwr -useb get.scoop.sh | iex`*

### 2. Login & Link Project
```powershell
supabase login
# In the root directory (c:\Users\Singh\OneDrive\Desktop\gully-classes-vision-28)
supabase link --project-ref your-project-id
```

### 3. Set Environment Secrets
You must set these for the `payment` function to work:
```powershell
supabase secrets set RAZORPAY_KEY_ID=your_key_id
supabase secrets set RAZORPAY_KEY_SECRET=your_key_secret
supabase secrets set SUPABASE_URL=your_supabase_url
supabase secrets set SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 4. Deploy the Function
// turbo
```powershell
supabase functions deploy payment
```
