# SLMX — Production Deployment Checklist

## Pre-Deployment (Complete)
- [x] Production build passes (`npm run build`)
- [x] No localhost references in source code
- [x] Environment variables templated (`.env.example`)
- [x] Security headers configured (X-Frame-Options, CSP, etc.)
- [x] Caching strategy for static assets (365 days)
- [x] Git repository initialized with `.gitignore`
- [x] GitHub Actions CI/CD workflow created
- [x] Vercel configuration (`vercel.json`) with regions, headers, rewrites
- [x] SEO meta tags in layout (`title`, `description`)
- [x] Mobile-first responsive design verified
- [x] Framer Motion animations optimized (client-only)

## Manual Steps (Requires Your Credentials)

### 1. Push to GitHub
```powershell
cd slmx-website
gh auth login --web
gh repo create slmx --public --source=. --remote=origin --push
```

### 2. Deploy to Vercel (One-Click)
**Option A — Vercel Dashboard (Recommended):**
1. Go to https://vercel.com/new
2. Import your GitHub repo `slmx`
3. Framework auto-detected: Next.js
4. Click Deploy

**Option B — CLI:**
```powershell
npm i -g vercel
vercel login
vercel --prod
```

### 3. Custom Domain
1. Vercel Dashboard → Project → Settings → Domains
2. Add `slmx.com` (or your domain)
3. Add DNS records at your registrar:
   - `A` record: `@` → `76.76.21.21`
   - `CNAME` record: `www` → `cname.vercel-dns.com`
4. Wait 5-30 min for DNS propagation
5. SSL auto-provisioned by Vercel (no action needed)

### 4. Environment Variables
Set in Vercel Dashboard → Settings → Environment Variables:
- `NEXT_PUBLIC_API_URL` = your backend URL (e.g., `https://api.slmx.com`)

### 5. CI/CD (Automatic Deploys)
After connecting GitHub to Vercel:
- Every push to `main` → automatic production deploy
- Every PR → automatic preview deploy
- GitHub Actions workflow (`.github/workflows/deploy.yml`) for lint + build validation

## Expected Output
- **Dev URL:** `https://slmx.vercel.app` (or your team slug)
- **Production URL:** `https://slmx.com` (after domain connected)
- **SSL:** Automatic HTTPS via Let's Encrypt
- **CDN:** Edge network (50+ regions)
- **Speed:** <1s First Contentful Paint globally
