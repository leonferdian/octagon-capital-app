# Component Documentation

## Overview

This document provides comprehensive documentation for all reusable components in the Octagon Capital platform. Components are organized by category and include usage examples, props, and best practices.

## 🎨 UI Components

### Button

A versatile button component with multiple variants and sizes.

```tsx
import { Button } from "@/components/ui/button"

<Button variant="default" size="default">
  Click me
</Button>
```

**Props:**
- `variant`: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
- `size`: "default" | "sm" | "lg" | "icon"
- `disabled`: boolean
- `onClick`: function

**Examples:**
```tsx
// Primary button
<Button>Submit</Button>

// Destructive action
<Button variant="destructive">Delete</Button>

// Outline style
<Button variant="outline">Cancel</Button>

// Icon button
<Button size="icon">
  <PlusIcon />
</Button>
```

### Card

Container component for grouping related content.

```tsx
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Portfolio Overview</CardTitle>
    <CardDescription>Your investment performance</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Portfolio content goes here</p>
  </CardContent>
  <CardFooter>
    <Button>View Details</Button>
  </CardFooter>
</Card>
```

### Input

Text input component with validation support.

```tsx
import { Input } from "@/components/ui/input"

<Input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
```

**Props:**
- `type`: string (text, email, password, number, etc.)
- `placeholder`: string
- `value`: string | number
- `onChange`: function
- `disabled`: boolean
- `className`: string

### Badge

Small status indicator component.

```tsx
import { Badge } from "@/components/ui/badge"

<Badge variant="default">Active</Badge>
<Badge variant="secondary">Pending</Badge>
<Badge variant="destructive">Error</Badge>
<Badge variant="outline">Optional</Badge>
```

**Props:**
- `variant`: "default" | "secondary" | "destructive" | "outline"
- `children`: ReactNode

### Tabs

Tabbed interface for organizing content.

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="analytics">Analytics</TabsTrigger>
    <TabsTrigger value="settings">Settings</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">
    Portfolio overview content
  </TabsContent>
  <TabsContent value="analytics">
    Analytics content
  </TabsContent>
</Tabs>
```

### Progress

Progress bar component for showing completion status.

```tsx
import { Progress } from "@/components/ui/progress"

<Progress value={75} className="w-full" />
```

**Props:**
- `value`: number (0-100)
- `className`: string

## 📊 Dashboard Components

### PortfolioOverview

Main portfolio dashboard component displaying key metrics.

```tsx
import { PortfolioOverview } from "@/components/dashboard/portfolio-overview"

<PortfolioOverview />
```

**Features:**
- Total portfolio value display
- Performance metrics (24h, 7d, 30d)
- Asset allocation visualization
- Quick action buttons

### AssetAllocation

Interactive asset allocation chart with hover details.

```tsx
import { AssetAllocation } from "@/components/dashboard/asset-allocation"

<AssetAllocation
  data={allocationData}
  onAssetClick={handleAssetClick}
/>
```

**Props:**
- `data`: AllocationData[]
- `onAssetClick`: (asset: Asset) => void
- `showPercentages`: boolean (default: true)

### PortfolioAnalytics

Advanced analytics dashboard with risk metrics and performance attribution.

```tsx
import { PortfolioAnalytics } from "@/components/dashboard/portfolio-analytics"

<PortfolioAnalytics
  portfolioSnapshot={snapshot}
  marketData={marketData}
  portfolioReturns={returns}
  marketReturns={benchmarkReturns}
/>
```

**Props:**
- `portfolioSnapshot`: PortfolioSnapshot
- `marketData`: MarketData[]
- `portfolioReturns`: number[]
- `marketReturns`: number[]

### RecentTransactions

Transaction history component with filtering and pagination.

```tsx
import { RecentTransactions } from "@/components/dashboard/recent-transactions"

<RecentTransactions
  transactions={transactions}
  limit={10}
  showFilters={true}
/>
```

## 🔐 Authentication Components

### SignInForm

User sign-in form with multiple authentication methods.

```tsx
import { SignInForm } from "@/components/auth/signin-form"

<SignInForm
  onSuccess={handleSignInSuccess}
  redirectTo="/dashboard"
/>
```

**Props:**
- `onSuccess`: (user: User) => void
- `redirectTo`: string
- `providers`: AuthProvider[]

### UserMenu

User profile dropdown menu.

```tsx
import { UserMenu } from "@/components/auth/user-menu"

<UserMenu user={user} />
```

## 🧭 Navigation Components

### SiteHeader

Main application header with navigation and user menu.

```tsx
import { SiteHeader } from "@/components/site-header"

<SiteHeader user={user} />
```

**Props:**
- `user`: User | null
- `className`: string

### MobileNav

Mobile navigation component for small screens.

```tsx
import { MobileNav } from "@/components/mobile-nav"

<MobileNav />
```

### Breadcrumb

Navigation breadcrumb component.

```tsx
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Portfolio</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```

## 📝 Form Components

### AssetForm

Asset creation and editing form.

```tsx
import { AssetForm } from "@/components/dashboard/asset-form"

<AssetForm
  asset={existingAsset} // For editing
  portfolioId="portfolio-123"
  onSuccess={handleSuccess}
  onCancel={handleCancel}
/>
```

**Props:**
- `asset`: Asset (optional - for editing)
- `portfolioId`: string (required)
- `onSuccess`: (asset: Asset) => void
- `onCancel`: () => void

### RebalancingForm

Portfolio rebalancing configuration form.

```tsx
import { RebalancingForm } from "@/components/dashboard/rebalancing-form"

<RebalancingForm
  currentAllocations={currentAllocations}
  targetAllocations={targetAllocations}
  onSubmit={handleRebalancing}
/>
```

## 🎯 Chart Components

### PriceChart

Interactive price chart with multiple timeframes.

```tsx
import { PriceChart } from "@/components/charts/price-chart"

<PriceChart
  symbol="AAPL"
  timeframe="1D"
  height={400}
  showVolume={true}
/>
```

**Props:**
- `symbol`: string (required)
- `timeframe`: "1D" | "1W" | "1M" | "3M" | "6M" | "1Y"
- `height`: number
- `showVolume`: boolean

### AllocationChart

Pie chart for asset allocation visualization.

```tsx
import { AllocationChart } from "@/components/charts/allocation-chart"

<AllocationChart
  data={allocationData}
  size={300}
  showLabels={true}
  interactive={true}
/>
```

**Props:**
- `data`: AllocationData[]
- `size`: number
- `showLabels`: boolean
- `interactive`: boolean

## 🔔 Notification Components

### Toaster

Toast notification system.

```tsx
import { Toaster } from "@/components/ui/toaster"
import { useToast } from "@/components/ui/use-toast"

const { toast } = useToast()

// Usage
toast({
  title: "Success",
  description: "Portfolio updated successfully",
  variant: "default"
})
```

### Toast Variants
- `default`: General notifications
- `destructive`: Error messages
- `success`: Success confirmations

## 🎨 Theme Components

### ThemeProvider

Application theme provider with dark/light mode support.

```tsx
import { ThemeProvider } from "@/components/theme-provider"

<ThemeProvider
  attribute="class"
  defaultTheme="system"
  enableSystem
  disableTransitionOnChange
>
  {children}
</ThemeProvider>
```

**Props:**
- `attribute`: string
- `defaultTheme`: "dark" | "light" | "system"
- `enableSystem`: boolean
- `disableTransitionOnChange`: boolean

### ThemeToggle

Theme switcher component.

```tsx
import { ThemeToggle } from "@/components/theme-toggle"

<ThemeToggle />
```

## 🔄 Loading Components

### LoadingSpinner

Animated loading spinner.

```tsx
import { LoadingSpinner } from "@/components/ui/loading-spinner"

<LoadingSpinner size="md" />
```

**Props:**
- `size`: "sm" | "md" | "lg"
- `className`: string

### Skeleton

Loading skeleton placeholder.

```tsx
import { Skeleton } from "@/components/ui/skeleton"

<Skeleton className="h-4 w-full" />
<Skeleton className="h-32 w-full" />
```

## ⚠️ Error Components

### ErrorBoundary

React error boundary for graceful error handling.

```tsx
import { ErrorBoundary } from "@/components/error-boundary"

<ErrorBoundary fallback={<ErrorFallback />}>
  <ComponentThatMightError />
</ErrorBoundary>
```

### ErrorFallback

Error display component.

```tsx
import { ErrorFallback } from "@/components/error-fallback"

<ErrorFallback
  error={error}
  resetError={resetError}
  title="Something went wrong"
/>
```

## 🧪 Testing Components

### TestWrapper

Testing utility for consistent component rendering.

```tsx
import { renderWithProviders } from "@/__tests__/test-utils"

// In tests
renderWithProviders(<YourComponent />, {
  initialEntries: ['/dashboard'],
  user: mockUser
})
```

## 📱 Responsive Components

### ResponsiveContainer

Responsive container with breakpoint-based styling.

```tsx
import { ResponsiveContainer } from "@/components/responsive-container"

<ResponsiveContainer>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
    {/* Content */}
  </div>
</ResponsiveContainer>
```

### MobileOnly

Component that only renders on mobile devices.

```tsx
import { MobileOnly } from "@/components/mobile-only"

<MobileOnly>
  <MobileNavigation />
</MobileOnly>
```

## 🎯 Icon Components

### Icons

Centralized icon system using Lucide React.

```tsx
import { Icons } from "@/components/icons"

// Available icons
Icons.layoutDashboard    // Dashboard icon
Icons.pieChart          // Portfolio icon
Icons.barChart3         // Market icon
Icons.calculator        // Calculator icon
Icons.users             // Users/Clan icon
Icons.settings          // Settings icon
Icons.activity          // Analytics icon
Icons.target            // Rebalancing icon
```

**Usage:**
```tsx
<Icons.layoutDashboard className="h-4 w-4" />
<IconComponent className="h-6 w-6 text-blue-500" />
```

## 🔧 Utility Components

### Tooltip

Hover tooltip component.

```tsx
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger>
      <Button variant="ghost" size="icon">
        <Icons.helpCircle />
      </Button>
    </TooltipTrigger>
    <TooltipContent>
      <p>Get help with this feature</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>
```

### Dialog

Modal dialog component.

```tsx
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
      <DialogDescription>
        Dialog description goes here.
      </DialogDescription>
    </DialogHeader>
    {/* Dialog content */}
  </DialogContent>
</Dialog>
```

## 📋 Best Practices

### Component Guidelines

1. **Consistent Naming**: Use PascalCase for component names
2. **Prop Types**: Always define prop types with TypeScript
3. **Default Props**: Provide sensible defaults
4. **Error Handling**: Include error boundaries where appropriate
5. **Accessibility**: Ensure WCAG compliance
6. **Responsive Design**: Test on multiple screen sizes

### Performance Considerations

1. **Memoization**: Use React.memo for expensive components
2. **Lazy Loading**: Code-split large components
3. **Bundle Size**: Monitor component bundle impact
4. **Re-renders**: Minimize unnecessary re-renders

### Testing Guidelines

1. **Unit Tests**: Test component behavior in isolation
2. **Integration Tests**: Test component interactions
3. **Visual Tests**: Verify UI appearance with snapshots
4. **Accessibility Tests**: Ensure keyboard navigation works

## 🔄 Migration Guide

### Upgrading Components

When updating components:

1. **Version Control**: Update in feature branches
2. **Backwards Compatibility**: Maintain API compatibility
3. **Documentation**: Update component docs
4. **Testing**: Add/update tests
5. **Changelog**: Document breaking changes

### Deprecation Process

1. **Mark as deprecated**: Add deprecation warnings
2. **Provide alternatives**: Suggest replacement components
3. **Migration timeline**: Set removal timeline
4. **Communication**: Inform users of changes

## 📚 Additional Resources

- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Radix UI Primitives](https://radix-ui.com)
- [Lucide Icons](https://lucide.dev)
- [TailwindCSS](https://tailwindcss.com)

---

*This component documentation is automatically generated and kept in sync with the codebase.*
