# Deployment Guide - Nexus

Complete guide for deploying your immersive 3D web experience to production.

## 📋 Pre-Deployment Checklist

- [ ] All dependencies installed and tested
- [ ] Environment variables configured
- [ ] Build completes without errors
- [ ] Performance metrics verified (Lighthouse score > 80)
- [ ] Tested on target browsers and devices
- [ ] SEO meta tags configured
- [ ] Analytics setup complete
- [ ] Security headers configured
- [ ] CDN setup (if using)
- [ ] SSL certificate ready

## 🚀 Deployment Platforms

### 1. Vercel (Recommended)

Vercel is the official Next.js hosting provider with zero-config deployment.

**Setup:**
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

**Configuration (vercel.json):**
```json
{
  "buildCommand": "next build",
  "outputDirectory": ".next",
  "env": {
    "NEXT_PUBLIC_APP_NAME": "Nexus",
    "NEXT_PUBLIC_ENABLE_SOUND": "true",
    "NEXT_PUBLIC_ENABLE_PARTICLES": "true"
  }
}
```

**Benefits:**
- ✅ Automatic deployments on git push
- ✅ Edge Functions support
- ✅ Built-in analytics
- ✅ Free tier available
- ✅ Excellent Next.js integration

### 2. Netlify

**Setup:**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

**Configuration (netlify.toml):**
```toml
[build]
  command = "npm run build"
  publish = "out"

[env]
  NODE_ENV = "production"

[[headers]]
  for = "/*"
  [headers.values]
    X-Content-Type-Options = "nosniff"
    X-Frame-Options = "SAMEORIGIN"
    X-XSS-Protection = "1; mode=block"
```

### 3. AWS Amplify

**Setup:**
```bash
# Install Amplify CLI
npm install -g @aws-amplify/cli

# Initialize
amplify init

# Deploy
amplify publish
```

### 4. DigitalOcean App Platform

**Via Dashboard:**
1. Connect your GitHub repository
2. Configure build settings
3. Set environment variables
4. Deploy

**Manual:**
```bash
# Build Docker container
docker build -t nexus:latest .

# Push to registry
docker push your-registry/nexus:latest

# Deploy using doctl CLI
doctl apps create --spec app.yaml
```

### 5. Self-Hosted (VPS)

**On Linux server:**

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone repository
git clone https://github.com/yourname/nexus.git
cd nexus

# Install dependencies
npm ci --production

# Build
npm run build

# Install PM2 for process management
npm install -g pm2

# Start application
pm2 start npm --name "nexus" -- start

# Setup auto-restart on reboot
pm2 startup
pm2 save

# Setup Nginx reverse proxy
sudo apt-get install nginx
```

**Nginx Configuration:**
```nginx
upstream nexus {
    server localhost:3000;
}

server {
    listen 80;
    server_name yourdomain.com;
    
    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    # Security headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css text/javascript application/json application/javascript;
    gzip_min_length 1024;

    location / {
        proxy_pass http://nexus;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /_next/static {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

**SSL Certificate with Let's Encrypt:**
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d yourdomain.com
```

## 🔧 Environment Configuration

### Production Environment Variables

Create `.env.production.local`:
```
# App
NEXT_PUBLIC_APP_NAME=Nexus
NEXT_PUBLIC_APP_URL=https://yourdomain.com

# Features
NEXT_PUBLIC_ENABLE_SOUND=true
NEXT_PUBLIC_ENABLE_FPS_COUNTER=false
NEXT_PUBLIC_ENABLE_PARTICLES=true

# Analytics
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id
NEXT_PUBLIC_MIXPANEL_TOKEN=your-mixpanel-token

# API
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
API_SECRET_KEY=your-secret-key

# CDN (optional)
NEXT_PUBLIC_CDN_URL=https://cdn.yourdomain.com
```

## 📊 Performance Optimization

### Build Optimization
```bash
# Analyze bundle size
npm run analyze

# Generate optimized bundle
npm run build

# Test production build locally
npm start
```

### Image Optimization
```typescript
import Image from 'next/image';

// Good - optimized
<Image src="/image.png" alt="description" width={800} height={600} />

// Avoid - not optimized
<img src="/image.png" alt="description" />
```

### Code Splitting
```typescript
// Dynamic imports reduce bundle size
const Scene = dynamic(() => import('@/components/3d/Scene'), {
  loading: () => <LoadingScreen />,
  ssr: false,
});
```

## 🔒 Security Headers

Add to `next.config.js`:
```javascript
module.exports = {
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
};
```

## 📈 Monitoring & Analytics

### Vercel Analytics
```bash
# Enable Web Vitals tracking
# Install @vercel/analytics
npm install @vercel/analytics

# In app
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  return (
    <>
      <YourComponent />
      <Analytics />
    </>
  );
}
```

### Custom Analytics
```typescript
// Track events
const trackEvent = (name: string, properties?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', name, properties);
  }
};
```

### Monitoring Tools
- **Sentry** - Error tracking
- **LogRocket** - Session replay
- **New Relic** - Performance monitoring
- **Datadog** - Infrastructure monitoring

## 🧪 Testing Before Deployment

### Performance Testing
```bash
# Lighthouse CLI
npm install -g @lhci/cli@latest

# Run audit
lhci autorun

# Check metrics
# Target: LCP < 2.5s, CLS < 0.1, FID < 100ms
```

### Security Testing
```bash
# OWASP dependency check
npm audit

# Security headers check
curl -I https://yourdomain.com

# SSL test
# https://www.ssllabs.com/ssltest/
```

### Browser Testing
- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Safari
- Chrome Mobile

## 🚨 Rollback Procedure

### Vercel Rollback
```bash
vercel rollback
```

### Manual Rollback (Self-hosted)
```bash
# Revert to previous version
git revert <commit-hash>
npm run build
pm2 restart nexus
```

## 📝 Deployment Checklist

```markdown
## Pre-Deployment
- [ ] Code review completed
- [ ] All tests pass
- [ ] No console errors/warnings
- [ ] Build completes successfully
- [ ] Environment variables set
- [ ] SSL certificate ready
- [ ] Domain DNS configured

## Post-Deployment
- [ ] Verify site loads correctly
- [ ] Check all links work
- [ ] Test interactive features
- [ ] Verify mobile responsiveness
- [ ] Check analytics tracking
- [ ] Monitor error logs
- [ ] Performance metrics acceptable
- [ ] Backup configured

## Monitoring
- [ ] Daily log checks first week
- [ ] Weekly performance review
- [ ] Monthly security audit
- [ ] Traffic analytics review
- [ ] User feedback monitoring
```

## 📞 Support & Troubleshooting

### Common Issues

**Build fails with memory error:**
```bash
export NODE_OPTIONS=--max_old_space_size=4096
npm run build
```

**WebGL not working:**
- Check browser WebGL support
- Verify GPU drivers updated
- Test on different device/browser

**Performance issues:**
- Reduce particle count
- Disable post-processing
- Enable image optimization
- Use CDN for static assets

**SSL certificate error:**
```bash
# Verify certificate
openssl x509 -in /path/to/cert.pem -text -noout

# Renew Let's Encrypt certificate
sudo certbot renew --force-renewal
```

## 🎯 Next Steps

1. Set up continuous deployment (GitHub Actions, etc.)
2. Configure monitoring and alerting
3. Implement analytics tracking
4. Set up automated backups
5. Create incident response plan
6. Document maintenance procedures
7. Plan scaling strategy

---

For platform-specific help:
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com/)
- [AWS Docs](https://docs.aws.amazon.com/)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
