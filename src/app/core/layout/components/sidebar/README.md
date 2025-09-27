# Sidebar Component

A fully-featured, responsive navigation sidebar component for the Minera Los Andes application. Built with Angular standalone components, signals, and Tailwind CSS.

## Features

- **3 Size Variants**: Large, Medium, and Small sizing options
- **Collapsible**: Toggle between expanded and collapsed states
- **Active State Management**: Automatic route-based active item detection
- **Responsive Design**: Mobile-friendly with overlay support
- **Accessibility**: Full ARIA support and keyboard navigation
- **Signal-Based State**: Reactive state management using Angular Signals
- **Lucide Icons**: Integrated icon system
- **Smooth Animations**: Tailored transitions and hover effects

## Installation

The component is already included in the core layout module. No additional installation is required.

## Usage

### Basic Implementation

```typescript
import { Component } from '@angular/core';
import { Sidebar } from '@core/layout/components/sidebar';

@Component({
  selector: 'app-layout',
  template: `
    <div class="flex h-screen">
      <app-sidebar
        [size]="sidebarSize"
        [activeItemId]="activeItem"
        (navigationChanged)="onNavigationChange($event)"
        (sizeChanged)="onSizeChange($event)"
      />
      <main class="flex-1">
        <router-outlet />
      </main>
    </div>
  `,
  imports: [Sidebar, RouterOutlet]
})
export class LayoutComponent {
  sidebarSize: SidebarSize = 'medium';
  activeItem = '';

  onNavigationChange(item: NavigationItem) {
    console.log('Navigation changed to:', item);
  }

  onSizeChange(size: SidebarSize) {
    this.sidebarSize = size;
    // Persist preference
    localStorage.setItem('sidebar-size', size);
  }
}
```

### Component API

#### Inputs

| Input | Type | Default | Description |
|-------|------|---------|-------------|
| `size` | `'large' \| 'medium' \| 'small'` | `'medium'` | Controls the visual size of the sidebar |
| `activeItemId` | `string` | `''` | Explicitly sets the active navigation item |

#### Outputs

| Output | Type | Description |
|--------|------|-------------|
| `navigationChanged` | `EventEmitter<NavigationItem>` | Emits when a navigation item is clicked |
| `sizeChanged` | `EventEmitter<SidebarSize>` | Emits when the size is changed |

#### Public Methods

| Method | Parameters | Description |
|--------|------------|-------------|
| `navigateToItem` | `item: NavigationItem` | Programmatically navigate to an item |
| `toggleExpanded` | - | Toggle between expanded and collapsed states |
| `setSize` | `size: SidebarSize` | Set the sidebar size |
| `setHoveredItem` | `itemId: string \| null` | Set the currently hovered item |

### Navigation Item Interface

```typescript
interface NavigationItem {
  id: string;           // Unique identifier
  label: string;        // Display label
  route: string;        // Angular route path
  icon: any;           // Lucide icon component
  description?: string; // Optional tooltip description
}
```

## Size Variants

### Large
- Font size: 16px
- Icon size: 16.667px
- Gap: 8px
- Padding: 12px

### Medium (Default)
- Font size: 14px
- Icon size: 13.5px
- Gap: 6px
- Padding: 10px

### Small
- Font size: 12px
- Icon size: 10.667px
- Gap: 4px
- Padding: 8px

## Styling

The component uses Tailwind CSS classes with the following color scheme:

- **Active Background**: `bg-blue-100` (#DBEAFE)
- **Active Text**: `text-sky-900` (#024A70)
- **Inactive Text**: `text-sky-950` (#052F4A)
- **Background**: `bg-white`
- **Border**: `border-slate-200` (#E2E8F0)

### Custom CSS Classes

The component exposes computed classes that can be accessed:

```typescript
// Navigation item classes
navItemClasses()(itemId: string): string

// Icon classes
iconClasses()(itemId: string): string

// Label classes
labelClasses()(itemId: string): string
```

## Accessibility

The component includes comprehensive accessibility features:

- Semantic HTML with proper ARIA attributes
- Keyboard navigation support
- Screen reader announcements
- Focus visible indicators
- High contrast mode support
- Reduced motion support

## Mobile Responsiveness

On mobile devices (< 768px), the sidebar:
- Becomes a fixed overlay
- Slides in from the left
- Includes a backdrop overlay
- Can be toggled via a mobile menu button

## Examples

### With Custom Navigation Items

```typescript
export class CustomLayoutComponent {
  customNavItems: NavigationItem[] = [
    {
      id: 'overview',
      label: 'Overview',
      route: '/overview',
      icon: Home,
      description: 'System overview'
    },
    {
      id: 'analytics',
      label: 'Analytics',
      route: '/analytics',
      icon: TrendingUp,
      description: 'Data analytics'
    }
  ];
}
```

### Programmatic Navigation

```typescript
@ViewChild(Sidebar) sidebar!: Sidebar;

navigateToReports() {
  const reportsItem = this.sidebar.navigationItems.find(
    item => item.id === 'reportes'
  );
  if (reportsItem) {
    this.sidebar.navigateToItem(reportsItem);
  }
}
```

### Persisting User Preferences

```typescript
ngOnInit() {
  // Restore saved preferences
  const savedSize = localStorage.getItem('sidebar-size') as SidebarSize;
  if (savedSize) {
    this.sidebarSize = savedSize;
  }

  const savedExpanded = localStorage.getItem('sidebar-expanded');
  if (savedExpanded === 'false') {
    this.sidebar.toggleExpanded();
  }
}
```

## Testing

The component includes comprehensive unit tests. Run tests with:

```bash
npm test -- sidebar
```

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 14+, Chrome Mobile

## Performance Considerations

- Uses OnPush change detection strategy
- Implements signal-based reactivity
- Lazy loads icons
- Optimized for Angular's zoneless mode

## Related Components

- [Header Component](../header/README.md)
- [Layout Component](../../README.md)

## Future Enhancements

- [ ] Nested navigation items support
- [ ] Search functionality
- [ ] Keyboard shortcuts
- [ ] Custom theme support
- [ ] Pinnable items
- [ ] Recent items section