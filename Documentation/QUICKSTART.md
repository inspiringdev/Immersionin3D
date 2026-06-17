# Quick Start Guide - Nexus

Get your immersive 3D web experience up and running in 5 minutes! 🚀

## Prerequisites

- **Node.js**: 18.0 or higher
- **npm** or **yarn**: Latest version
- **Git**: For cloning (optional)
- **Browser**: Modern WebGL-compatible browser (Chrome, Firefox, Safari, Edge)

## Installation (5 minutes)

### Step 1: Setup Project
```bash
# Navigate to project directory
cd nexus

# Install all dependencies
npm install
# or if using yarn
yarn install

# This installs ~60 packages including React, Three.js, Next.js, etc.
```

### Step 2: Configure Environment
```bash
# Copy example environment file
cp .env.local.example .env.local

# Modify .env.local if needed (optional, defaults are fine)
```

### Step 3: Start Development Server
```bash
# Run development server
npm run dev
# or yarn
yarn dev

# Output:
# > 3d-immersive-web@1.0.0 dev
# > next dev
# 
# ▲ Next.js 14.1.0
# - Local:        http://localhost:3000
# - Environments: .env.local
# 
# ✓ Ready in 2.5s
```

### Step 4: Open in Browser
```bash
# Open your browser and navigate to:
http://localhost:3000

# You should see:
# ✓ Loading screen with progress indicator
# ✓ 3D scene with particles
# ✓ Hero section with animated text
# ✓ Fully interactive 3D environment
```

**Congratulations!** Your immersive 3D experience is now running! 🎉

## What You'll See

1. **Loading Screen** (2 seconds)
   - Animated Nexus logo
   - Progress bar
   - Loading message

2. **3D Scene**
   - 15,000 interactive particles
   - Glowing torus knot
   - Orbiting rings
   - Floating geometries
   - Dynamic lighting

3. **Hero Section**
   - Animated title with gradient
   - Subtitle and CTA buttons
   - Scroll indicator

4. **Full Page**
   - Navigation menu
   - Feature cards
   - About section
   - Gallery preview
   - Contact section
   - Footer with social links

## Interacting with the Scene

### Mouse Controls
- **Move mouse**: Camera follows your cursor
- **Click on torus knot**: Toggles active state (glows more)
- **Mouse over buttons**: Hover effects activate

### Scroll
- **Scroll down**: See feature animations and content
- **Scroll up**: Return to hero section

### Mobile/Touch
- **Tap navigation**: Open/close mobile menu
- **Swipe**: Navigate sections
- **Touch**: Interactive 3D still responds

## Customization (Optional)

### Change Colors

Edit `tailwind.config.js` (line ~15):
```javascript
colors: {
  'accent-primary': '#YOUR_COLOR_HERE',   // Currently #6a4aff
  'accent-secondary': '#YOUR_COLOR_HERE', // Currently #ff6b9d
  'accent-tertiary': '#YOUR_COLOR_HERE',  // Currently #3acfff
}
```

### Adjust Particle Count

Edit `src/app/page.tsx` (find Scene component):
```typescript
<Particles count={25000} speed={0.5} />  // Was 15000, now 25000
```

### Enable FPS Counter

Edit `.env.local`:
```
NEXT_PUBLIC_ENABLE_FPS_COUNTER=true
```

### Disable Auto-rotation

Edit `src/components/3d/CameraController.tsx`:
```typescript
// Comment out auto-rotation code
// groupRef.current.rotation.x += 0.002;
```

## Development Tasks

### Building
```bash
# Create optimized production build
npm run build

# Check build output
# ✓ Compiled successfully
# ✓ Static files created: .next
# ✓ Server build: 1.2 MB
```

### Testing Build Locally
```bash
# Start production server
npm start

# Visit http://localhost:3000
# Should work identical to dev mode but faster
```

### Code Quality
```bash
# Run linter
npm run lint

# Fix linting issues automatically
npm run lint -- --fix
```

### Analyze Bundle
```bash
# View bundle composition
npm run analyze

# Opens interactive visualization showing:
# - Component sizes
# - Dependency tree
# - Duplicated packages
# - Optimization opportunities
```

## Common Tasks

### Adding a New Feature Card

1. Edit `src/components/ui/Features.tsx`
2. Add to `features` array:
```typescript
{
  title: 'New Feature',
  description: 'Feature description here',
  icon: (<svg>...</svg>),
  color: 'accent-primary',
}
```
3. Save - page automatically reloads

### Changing Section Text

1. Edit `src/app/page.tsx`
2. Find section (e.g., "About Nexus")
3. Modify text content
4. Save - updates instantly

### Adding Social Links

1. Edit `src/components/ui/Footer.tsx`
2. Add to social links array
3. Provide icon SVG
4. Update href

## Troubleshooting

### Port 3000 Already in Use
```bash
# Use different port
npm run dev -- -p 3001

# Or kill process using port 3000
# On macOS/Linux
lsof -ti:3000 | xargs kill -9

# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### WebGL Not Supported
- Update your browser
- Check GPU drivers
- Try a different browser
- Test on https://get.webgl.org/

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Slow Performance
1. Check FPS counter (enable in .env.local)
2. Reduce particle count
3. Disable post-processing effects
4. Update GPU drivers
5. Close other applications

## Production Deployment

### One-Click Deploy to Vercel
```bash
# Login first time
npm install -g vercel
vercel login

# Deploy (automatic from git)
vercel

# Production URL will be displayed
```

### Build for Self-Hosting
```bash
npm run build
npm start

# Server runs on http://localhost:3000
# Ready for production environment
```

See `DEPLOYMENT.md` for complete deployment guide.

## Performance Metrics

Check your experience:
```bash
# These are target metrics:
# - First Contentful Paint: < 2.5s
# - Largest Contentful Paint: < 4s
# - Time to Interactive: < 5s
# - FPS: 60 (stable)

# Use Lighthouse in Chrome DevTools:
# 1. Open DevTools (F12)
# 2. Go to Lighthouse tab
# 3. Click "Analyze page load"
```

## Helpful Commands Reference

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm start` | Run production build locally |
| `npm run lint` | Check code quality |
| `npm run lint -- --fix` | Auto-fix lint issues |
| `npm run analyze` | View bundle composition |

## Next Steps

1. **Explore Code**: Check out individual components
2. **Customize**: Change colors, text, particle count
3. **Deploy**: Follow DEPLOYMENT.md guide
4. **Learn**: Review ARCHITECTURE.md for deep dive
5. **Extend**: Add more features and sections

## Support & Resources

- **Issues**: Check terminal for error messages
- **Docs**: Read README.md and ARCHITECTURE.md
- **Examples**: Review component implementations
- **API Docs**: 
  - Three.js: https://threejs.org/docs/
  - React Three Fiber: https://docs.pmnd.rs/react-three-fiber/
  - Next.js: https://nextjs.org/docs

## Key Files to Know

| File | Purpose |
|------|---------|
| `src/app/page.tsx` | Main page layout |
| `src/components/3d/Scene.tsx` | 3D canvas |
| `src/components/3d/Particles.tsx` | Particle system |
| `src/components/ui/Navigation.tsx` | Top nav |
| `src/components/ui/Hero.tsx` | Hero section |
| `src/styles/globals.css` | Global styles |
| `tailwind.config.js` | Design tokens |

## Tips & Tricks

- **Hot Reload**: Changes save automatically - just refresh
- **Device Mode**: Press F12 → Toggle device toolbar for mobile view
- **Fullscreen**: Press F11 or Cmd+Ctrl+F for fullscreen
- **Screenshot**: Use DevTools device toolbar → Screenshot
- **Performance**: DevTools → Performance tab for profiling

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `F12` | Open DevTools |
| `Ctrl+Shift+C` | Inspect element |
| `Ctrl+Shift+J` | Open Console |
| `F11` | Fullscreen |
| `Ctrl+R` | Hard refresh |

---

**You're all set!** 🚀

Enjoy building and customizing your immersive 3D web experience.

For more detailed information, check out:
- `README.md` - Full documentation
- `ARCHITECTURE.md` - Technical architecture
- `DEPLOYMENT.md` - Deployment guide
