# SharePlate AI Coding Agent Instructions

## Project Overview
**SharePlate** is a React Native + Expo mobile app for community food sharing. The app connects **donors** (shops/restaurants with surplus food) and **recipients** (users seeking affordable food). Built with TypeScript, Expo Router for navigation, and Tailwind CSS.

## Architecture

### Core Data Flow
1. **AppContext** ([context/AppContext.tsx](context/AppContext.tsx)) - Central state management
   - Manages `userRole` (DONOR/RECIPIENT/null), `userProfile`, `availableItems`, `claimedItems`
   - Uses `useApp()` hook to access context throughout app
   - Food items flow from initial state in [constants/data.ts](constants/data.ts) to `availableItems`

2. **Navigation Structure** (Expo Router file-based routing)
   - Root layout ([app/_layout.tsx](app/_layout.tsx)) wraps entire app with `AppProvider`
   - Auth screens: `(auth)/sign-in`, `(auth)/sign-up` - displayed before user role is set
   - Tab-based navigation: `(tabs)/home`, `(tabs)/browse`, `(tabs)/add`, `(tabs)/chat`, `(tabs)/profile`
   - Modal route: `claimed` - shows user's claimed items

3. **Component Patterns**
   - **FoodCard** ([components/FoodCard.tsx](components/FoodCard.tsx)) - Reusable food item display
     - Shows image, time-left badge, diet info, price, and conditional claim button
     - Button visibility depends on `userRole === 'RECIPIENT'` and `!hideClaimButton` props
     - Calls `addToClaimed()` on claim action

### State Management
- **User Role Selection**: Drives UI visibility (e.g., claim buttons only show for RECIPIENTS)
- **Claimed Items**: Accumulated via `addToClaimed()` - avoids duplicates by ID
- **Available Items**: Prepended with new listings via `addListing()`
- No backend integration yet - all data is client-side in memory

## Key Conventions

### Data Types
- All FoodItems have: `id`, `name`, `shop`, `price`, `image` (Unsplash URLs), `timeLeft`, `diet` (Vegetarian/Vegan/None)
- Refer to [constants/data.ts](constants/data.ts#L1) for `FoodItem` interface

### Styling
- **Color Scheme** ([constants/theme.ts](constants/theme.ts)): Primary green `#2E7D58`, secondary indigo `#5C6BC0`
- **Typography**: Named sizes (xs/sm/base/lg/xl/xxl/xxxl) in SIZES object
- Use React Native StyleSheet for mobile-first styling (not Tailwind - it's for web only)

### User Roles
- **DONOR**: Lists food items via `addListing()`
- **RECIPIENT**: Browses and claims items via `addToClaimed()`
- **null**: Unauthenticated - redirected to sign-in

## Developer Workflow

### Starting the App
```bash
npm install
npm start  # expo start - shows platform options (web/iOS/Android)
npm run ios     # iOS simulator
npm run android # Android emulator
npm run web     # Web (Tailwind CSS enabled here)
npm run lint    # ESLint check
```

### File Organization
- **app/** - Screens and layouts (file-based routes)
- **components/** - Reusable React components
- **constants/** - Data, colors, fonts (immutable config)
- **context/** - Global state (AppContext only)
- No services/utils directory yet - add as patterns emerge

## Integration Points

### Adding Features
1. **New screens**: Create in `app/` (e.g., `app/terms.tsx`) - auto-routed
2. **New context data**: Extend `AppContextType` interface and `AppProvider` state
3. **New components**: Add to `components/` with typed props
4. **Backend integration**: Create `services/` directory for API calls when needed

### Modal Screens
- Use `presentation: 'modal'` in Stack.Screen options (see `claimed` screen)
- Modals show header with back button by default

## Common Patterns

### Using Context
```tsx
import { useApp } from '../context/AppContext';

export default function MyComponent() {
  const { userRole, addToClaimed, availableItems } = useApp();
  // Use context data...
}
```

### Role-Based Rendering
```tsx
{userRole === 'RECIPIENT' && <ClaimButton />}
{userRole === 'DONOR' && <AddListingButton />}
```

### Type Safety
- Always define prop interfaces for components
- FoodItem is the primary domain model - extend carefully
- UserProfile interface in AppContext may expand with address, phone, etc.

## Known Limitations & TODOs
- No backend API - food data is static mock data
- User authentication is not implemented (auth screens are UI only)
- Chat functionality exists as tab but no implementation
- Consider: Profile persistence, real-time updates, image upload for donors
