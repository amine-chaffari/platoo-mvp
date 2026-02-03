# Architecture & Best Practices

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Input, Card, etc.)
│   ├── post/           # Post-related components
│   ├── Header.tsx      # App header component
│   └── Sidebar.tsx     # Navigation sidebar
├── constants/          # App constants
│   ├── colors.ts       # Color definitions
│   └── config.ts       # App configuration
├── contexts/           # React Context providers
│   ├── ThemeContext.tsx
│   └── SidebarContext.tsx
├── hooks/              # Custom React hooks
│   └── useThemeColors.ts
├── navigation/         # Navigation configuration
│   └── AppNavigator.tsx
├── screens/            # Screen components
├── services/           # API and external services
│   ├── supabase.ts
│   └── stripe.ts
├── theme/              # Theme system
│   ├── index.ts        # Theme constants (spacing, typography, shadows)
│   └── typography.ts   # Typography utilities
├── types/              # TypeScript type definitions
│   ├── index.ts        # Domain types
│   └── navigation.ts   # Navigation types
└── utils/              # Utility functions
    ├── styles.ts       # Style utilities
    └── index.ts
```

## Design System

### Theme System

The app uses a centralized theme system located in `src/theme/`:

- **Spacing**: 4px base unit system (xs: 4px, sm: 8px, md: 12px, etc.)
- **Typography**: Consistent font sizes, weights, and line heights
- **Shadows**: Predefined shadow styles for elevation
- **Border Radius**: Consistent rounded corners
- **Colors**: Theme-aware colors via `useThemeColors()` hook

### Component Architecture

#### UI Components (`src/components/ui/`)

Base reusable components following React Native best practices:

- **Button**: Primary, secondary, outline, and ghost variants
- **Input**: Form input with label, error states, and icons
- **Avatar**: User avatar with fallback support
- **Card**: Container component with variants
- **Text**: Typography component with size/weight/color props
- **SearchInput**: Specialized search input component
- **ActionButton**: Icon button with label
- **PremiumOverlay**: Premium content overlay component

#### Post Components (`src/components/post/`)

Domain-specific components:

- **PostCard**: Reusable post card component with premium handling

### Best Practices

#### 1. Component Organization

- **Atomic Design**: Components organized by complexity (ui → post → screens)
- **Single Responsibility**: Each component has one clear purpose
- **Composition**: Build complex components from simple ones

#### 2. Performance Optimization

- **React.memo**: Used for components that receive stable props
- **useCallback**: For event handlers passed to child components
- **useMemo**: For expensive computations and style objects
- **FlatList Optimization**: `removeClippedSubviews`, `maxToRenderPerBatch`, `windowSize`

#### 3. TypeScript

- **Strict Typing**: All components and functions are properly typed
- **Type Exports**: Types exported from dedicated files
- **Navigation Types**: Separate navigation type definitions

#### 4. Styling

- **Theme-Aware**: All styles use theme colors via `useThemeColors()`
- **Consistent Spacing**: Use theme spacing constants
- **Style Functions**: `createStyles()` pattern for dynamic styles
- **No Magic Numbers**: All values come from theme constants

#### 5. Code Organization

- **Barrel Exports**: Use `index.ts` files for clean imports
- **Separation of Concerns**: Logic, UI, and styles separated
- **Reusability**: Extract common patterns into shared components

## Usage Examples

### Using Theme System

```typescript
import { spacing, borderRadius, typography, shadows } from '../theme';
import { useThemeColors } from '../hooks/useThemeColors';

const colors = useThemeColors();
const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    backgroundColor: colors.card,
    ...shadows.sm,
  },
});
```

### Using UI Components

```typescript
import { Button, Input, Card, Text } from '../components/ui';

<Card padding="lg" shadow="md">
  <Text size="lg" weight="semibold">Title</Text>
  <Input label="Email" placeholder="Enter email" />
  <Button title="Submit" onPress={handleSubmit} fullWidth />
</Card>
```

### Performance Optimization

```typescript
// Memoize callbacks
const handlePress = useCallback(() => {
  // handler logic
}, [dependencies]);

// Memoize styles
const styles = useMemo(() => createStyles(colors), [colors]);

// Memoize components
export const MyComponent = memo(({ prop }) => {
  // component logic
});
```

## Future Improvements

1. **State Management**: Consider adding Zustand or Redux for complex state
2. **Error Boundaries**: Add error boundaries for better error handling
3. **Loading States**: Create reusable loading components
4. **Form Validation**: Add form validation utilities
5. **Testing**: Add unit and integration tests
6. **Accessibility**: Improve accessibility labels and support
7. **Internationalization**: Add i18n support if needed
