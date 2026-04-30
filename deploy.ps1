# SLMX Production Deployment Guide
# Run each step sequentially in PowerShell

# ============================================================
# STEP 1: Connect to GitHub
# ============================================================

# Authenticate with GitHub (opens browser for OAuth)
gh auth login --web --scopes repo

# Create repository
gh repo create slmx --public --source=. --remote=origin --push

# Verify push
gh repo view --web

# ============================================================
# STEP 2: Deploy to Vercel
# ============================================================

# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy (first time — interactive)
vercel --yes

# Link project for future deploys
vercel link

# Deploy to production
vercel --prod

# ============================================================
# STEP 3: Connect Custom Domain (in Vercel dashboard)
# ============================================================

# Go to: https://vercel.com/dashboard
# Select your SLMX project → Settings → Domains
# Add your domain (e.g., slmx.com)

# Then add DNS records at your domain registrar:
#
# For root domain (slmx.com):
#   Type: A     | Name: @    | Value: 76.76.21.21
#
# For www subdomain (www.slmx.com):
#   Type: CNAME | Name: www  | Value: cname.vercel-dns.com
#
# Verification takes 5-30 minutes.
# Vercel auto-provisions SSL (HTTPS) — no manual config needed.

# ============================================================
# STEP 4: Set Environment Variables in Vercel
# ============================================================

# Go to: Vercel Dashboard → Project → Settings → Environment Variables
# Add:
#   NEXT_PUBLIC_API_URL = https://api.slmx.com
#
# Or via CLI:
vercel env add NEXT_PUBLIC_API_URL production

# ============================================================
# STEP 5: Verify Deployment
# ============================================================

# Your live URL will be: https://slmx-[team].vercel.app
# After custom domain: https://slmx.com

echo "Deployment complete! Visit your live URL above."
