# Nexus - Immersive 3D Web Experience

A breathtaking, production-ready 3D immersive website built with React, Next.js, and Three.js. Experience cutting-edge WebGL rendering with dynamic particle systems, interactive 3D geometry, and smooth animations.

## 🌟 Features

### Visual Experience
- ✨ **Full-screen 3D Scene** with WebGL rendering
- 🎆 **15,000+ Animated Particles** with interactive mouse response
- 🔮 **Interactive 3D Geometry** (Torus Knots, Orbiting Rings, Floating Polyhedrons)
- 💡 **Real-time Lighting** with shadows and reflections
- 🎨 **Post-processing Effects** (Bloom, Vignette, Color Grading)
- 📱 **Responsive Design** with mobile-friendly touch controls

### Interactivity
- 🖱️ **Mouse-follow Camera** with smooth damping
- ✅ **Click Interactions** on 3D objects (color change, scale, particle burst)
- 📜 **Scroll-based Animations** with parallax and rotation
- 🔄 **Auto-rotation** with user override
- ⚡ **Performance Optimized** with FPS monitoring

### UI/UX
- 🎯 **Animated Hero Text** with gradient effects
- 🧭 **Minimalist Navigation** with glassmorphism design
- 🔘 **Interactive Buttons** with hover effects
- ⏳ **Loading Screen** with progress indicator
- 🎨 **Feature Cards** with glassmorphism design
- 🔗 **Social Media Links** with smooth animations
- 👣 **Smooth Page Navigation** with scroll behavior

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone or extract the project**
   ```bash
   cd 3d-immersive-web
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```

4. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open in browser**
   Navigate to `http://localhost:3000`

## 📦 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   └── page.tsx            # Main page component
├── components/
│   ├── 3d/
│   │   ├── Scene.tsx       # Main 3D canvas
│   │   ├── Particles.tsx   # 15,000+ particle system
│   │   ├── TorusKnot.tsx   # Central 3D art piece
│   │   ├── OrbittingRings.tsx
│   │   ├── FloatingGeometries.tsx
│   │   ├── Lights.tsx      # Lighting setup
│   │   ├── CameraController.tsx
│   │   ├── Effects.tsx     # Post-processing
│   │   └── SceneLoader.tsx
│   └── ui/
│       ├── Navigation.tsx   # Nav with mobile menu
│       ├── Hero.tsx         # Hero section with CTA
│       ├── Features.tsx     # Feature cards
│       ├── Footer.tsx       # Footer with social links
│       └── LoadingScreen.tsx
├── context/
│   └── SceneContext.tsx    # 3D scene context
├── hooks/
│   ├── useAnimations.ts    # FPS and scroll hooks
│   └── useMouse.ts         # Mouse tracking hooks
├── store/
│   └── appStore.ts         # Zustand state management
├── styles/
│   └── globals.css         # Global styles
└── types/               # TypeScript types (if needed)

public/
├── favicon.ico
└── apple-touch-icon.png
```

## 🎨 Design System

### Color Palette
- **Primary**: `#6a4aff` (Purple)
- **Secondary**: `#ff6b9d` (Pink)
- **Tertiary**: `#3acfff` (Cyan)
- **Background**: `#0a0e27` (Dark Navy)

### Typography
- **Display**: Space Grotesk (bold, impactful)
- **Body**: Inter (readable, friendly)

### Shadows & Effects
- Glassmorphism with blur effects
- Gradient overlays and animations
- Glow effects with color-coded lighting

## 🛠️ Technology Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Next.js** | 14+ | Framework & routing |
| **React** | 18+ | Component library |
| **Three.js** | r159 | 3D rendering |
| **@react-three/fiber** | 8.15+ | React Three.js renderer |
| **@react-three/drei** | 9.102+ | 3D utility components |
| **Framer Motion** | 10.16+ | Animation library |
| **Zustand** | 4.4+ | State management |
| **Tailwind CSS** | 3.4+ | Utility-first CSS |
| **TypeScript** | 5.3+ | Type safety |

## 🎯 Key Features Explained

### Particle System
- **15,000+ Particles** for visual richness
- **Responsive to Mouse** movements
- **Color Gradient** from purple → pink → cyan
- **Wave Motion** for organic movement
- **Additive Blending** for glow effect
- **Boundary Wrapping** to keep particles in view

### 3D Objects
- **Torus Knot**: Central art piece with glow and hover effects
- **Orbiting Rings**: Multiple rotating rings with different speeds
- **Floating Geometries**: Icosahedrons, octahedrons, dodecahedrons
- **Interactive Core**: Glowing sphere that responds to clicks

### Camera System
- **Mouse Following**: Smooth camera follow based on cursor position
- **Damping**: Smooth lerp transitions for non-jerky movement
- **Auto-rotation**: Gentle scene rotation when not moving
- **Mobile Touch**: Support for touch-based interactions

### Performance Optimizations
- **LOD (Level of Detail)**: Dynamic quality adjustments
- **Efficient Rendering**: Batched geometry where possible
- **Memory Management**: Proper cleanup and disposal
- **FPS Monitoring**: Optional performance tracking
- **Responsive Canvas**: DPR detection for Retina displays

## 📱 Responsive Design

The site is fully responsive with:
- Mobile-first approach
- Touch-friendly navigation
- Optimized 3D rendering for mobile
- Adaptive UI elements

## 🎬 Animation Timeline

1. **Page Load**: Loading screen with progress bar
2. **Hero Entrance**: Staggered text animations with fade-in
3. **Continuous**: 3D particles, rotating geometry
4. **On Scroll**: Feature cards and content animations
5. **On Hover**: Interactive elements scale and glow

## 🔧 Customization Guide

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'accent-primary': '#YOUR_COLOR',
  'accent-secondary': '#YOUR_COLOR',
  'accent-tertiary': '#YOUR_COLOR',
}
```

### Adjust Particle Count
In `src/components/3d/Particles.tsx`:
```typescript
<Particles count={25000} speed={0.5} />
```

### Customize Animations
Modify `src/components/ui/Hero.tsx` and use Framer Motion variants

### Add New Sections
Create new components in `src/components/ui/` and add to `page.tsx`

## 📊 Performance Metrics

- **First Contentful Paint**: < 2.5s
- **Largest Contentful Paint**: < 4s
- **Cumulative Layout Shift**: < 0.1
- **FPS**: 60 FPS on modern hardware

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📦 Build & Deployment

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Other Platforms

**Netlify**:
```bash
npm run build
# Deploy the `out` directory
```

**Docker**:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY .next ./
EXPOSE 3000
CMD ["npm", "start"]
```

## 🔐 Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_APP_NAME=Nexus
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NEXT_PUBLIC_ENABLE_SOUND=true
NEXT_PUBLIC_ENABLE_FPS_COUNTER=false
NEXT_PUBLIC_ENABLE_PARTICLES=true
```

## 🐛 Troubleshooting

### 3D Scene Not Rendering
- Check WebGL support: `https://get.webgl.org/`
- Update GPU drivers
- Try disabling post-processing effects

### Performance Issues
- Reduce particle count
- Disable auto-rotation
- Lower geometry complexity
- Check FPS counter (`F` key toggle)

### Build Errors
- Delete `node_modules` and `.next`
- Run `npm install` again
- Clear npm cache: `npm cache clean --force`

## 📚 Learning Resources

- [Three.js Documentation](https://threejs.org/docs/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/)
- [Drei Components](https://github.com/pmndrs/drei)
- [Framer Motion](https://www.framer.com/motion/)
- [Next.js Documentation](https://nextjs.org/docs)

## 🎓 Best Practices

1. **Code Quality**
   - Use TypeScript for type safety
   - Follow ESLint rules
   - Keep components modular

2. **Performance**
   - Monitor FPS regularly
   - Use React.memo for expensive components
   - Optimize image assets

3. **Accessibility**
   - Provide keyboard navigation
   - Use semantic HTML
   - Test with screen readers

4. **SEO**
   - Meta tags configured
   - Structured data ready
   - Mobile-friendly design

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 💬 Support

For questions or issues:
1. Check existing documentation
2. Review code comments
3. Open an issue on GitHub

## 🎉 Credits

Built with ❤️ using modern web technologies.

---

**Made with Three.js, React, and Next.js** ✨
