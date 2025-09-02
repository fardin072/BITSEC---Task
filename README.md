# 🚀 Next.js user-management Application

A modern, high-performance user management user-management built with **Next.js 14**, featuring **3D visualizations**, **intelligent caching**, and **smooth user experiences**.

## ✨ Key Features

### 🎯 **Core Functionality**
- **User Management**: Browse, search, and view detailed user profiles
- **Advanced Search**: Real-time search across multiple user fields
- **Smart Pagination**: Efficient data pagination with 5 users per page
- **Responsive Design**: Optimized for all screen sizes and devices

### 🎨 **3D & Animations**
- **Interactive 3D Landing Page**: Multiple floating models with crystal formations, geometric constellations, and animated torus rings
- **3D User Avatars**: Individual 3D scenes for each user profile
- **Framer Motion**: Smooth page transitions and micro-interactions
- **Performance Adaptive**: Automatically adjusts 3D complexity based on device capabilities

### ⚡ **Performance & Caching**
- **Axios-based API**: Modern HTTP client with interceptors and error handling
- **localStorage Caching**: Smart caching with 5-minute expiration for users, 2-minute for search results
- **Cache Management**: Built-in cache manager component for debugging and manual control
- **Fallback Strategy**: Graceful degradation when API fails, using cached data

### 🛠 **Developer Experience**
- **TypeScript**: Full type safety across the application
- **Next.js 14**: Latest App Router with Server Components where appropriate
- **Tailwind CSS**: Utility-first styling with custom animations
- **Component Architecture**: Modular, reusable components

## 🏗 **Architecture**

### **Project Structure**
```
app/                    # Next.js App Router
├── layout.tsx         # Root layout
├── page.tsx           # 3D Landing page
└── users/             # User management
    ├── page.tsx       # User list page
    └── [id]/
        └── page.tsx   # User details page

components/            # Reusable UI components
├── animations/        # 3D scenes and animations
├── layout/           # Navigation and layout
├── ui/               # Base UI components
└── users/            # User-specific components

hooks/                # Custom React hooks
├── useUsers.ts       # User data management
├── useSearch.ts      # Search functionality
└── usePagination.ts  # Pagination logic

lib/                  # Core utilities
├── api.ts            # Axios-based API with caching
└── constants.ts      # Application constants

types/                # TypeScript definitions
└── user.ts           # User data types
```

### **Data Flow**
1. **Client-side fetching** with Axios for all API calls
2. **localStorage caching** for improved performance
3. **Smart cache invalidation** with time-based expiration
4. **Graceful error handling** with fallback to cached data

## 🚀 **Getting Started**

### **Prerequisites**
- Node.js 18+ 
- pnpm (recommended) or npm/yarn

### **Installation**
```bash
# Clone the repository
git clone <repository-url>
cd user-management-app

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### **Available Scripts**
```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm typecheck    # Run TypeScript compiler check
```

## 🎮 **Features in Detail**

### **Enhanced 3D Landing Page**
- **Crystal Formation**: Animated icosahedron, octahedron, and cube with distortion effects
- **Geometric Constellation**: 50 floating points with dynamic connecting lines
- **Torus Ring System**: Three rotating rings with different materials and speeds
- **Floating Spheres**: 12 dynamic spheres with varying colors and animations
- **Performance Detection**: Automatically serves simplified scenes for lower-end devices

### **Smart Caching System**
```typescript
// Cache configuration
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes for users
const SEARCH_CACHE_DURATION = 2 * 60 * 1000 // 2 minutes for search

// Usage in components
const { users, loading, error, refetch, cacheInfo } = useUsers()
```

### **Cache Manager Component**
- **Real-time cache status** monitoring
- **Manual cache control** (clear users, search results, or all data)
- **Force refresh** functionality
- **Cache expiration** indicators
- **Development utilities** for debugging

### **API Integration**
- **JSONPlaceholder API** for user data
- **Axios interceptors** for request/response logging
- **Error handling** with automatic retries
- **Avatar generation** using DiceBear API

## 🎨 **UI Components**

### **3D Components**
- `Enhanced3DScene`: Full-featured 3D background with multiple models
- `SimpleEnhanced3DScene`: Performance-optimized version
- `ThreeScene`: Individual user avatar scenes

### **User Components**  
- `UserList`: Paginated user display with loading states
- `UserRow`: Individual user cards with animations
- `UserDetails`: Comprehensive user profile view
- `SearchBar`: Real-time search with debouncing

### **Utility Components**
- `CacheManager`: localStorage cache management
- `Pagination`: Smart pagination with ellipsis
- `Loader`: Multiple loading variants

## 🔧 **Configuration**

### **Environment Variables**
No environment variables required - uses public JSONPlaceholder API.

### **Customization**
- **Cache Duration**: Modify `CACHE_DURATION` in `lib/api.ts`
- **Pagination Size**: Change default in `lib/constants.ts`
- **3D Complexity**: Adjust models in `Enhanced3DScene.tsx`
- **Colors & Themes**: Update `tailwind.config.js`

## 📱 **Browser Support**
- **Modern browsers** with ES2020+ support
- **WebGL support** required for 3D features
- **Mobile optimized** with touch interactions
- **Graceful degradation** for older browsers

## 🐛 **Debugging**

### **Cache Debugging**
```typescript
import { devUtils, cacheUtils } from '@/lib/api'

// Log cache information
devUtils.logCacheInfo()

// Force refresh all data
await devUtils.forceRefresh()

// Get cache status
const info = cacheUtils.getCacheInfo()
```

### **Performance Monitoring**
- Use React Developer Tools for component profiling
- Monitor Network tab for API calls and caching behavior
- Use the built-in Cache Manager for real-time cache status

## 🚀 **Deployment**

### **Build for Production**
```bash
pnpm build
```

### **Deploy Options**
- **Vercel**: Optimized for Next.js applications
- **Netlify**: Static site generation support
- **Docker**: Containerized deployment
- **Traditional hosting**: Any Node.js hosting provider

## 🤝 **Contributing**
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 **License**
MIT License - see LICENSE file for details

---

**Built with ❤️ using Next.js 14, TypeScript, Tailwind CSS, Three.js, and Framer Motion**
