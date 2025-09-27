# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Minera Los Andes** is an Angular 20+ web application for a Chilean mining company, managing operations for "Faena Principal - Sector Norte". It's a modern enterprise application built with Angular standalone components, Tailwind CSS, and Angular Signals.

## Development Commands

```bash
# Start development server
npm start
# or
ng serve

# Build for production
npm run build
# or
ng build

# Build in watch mode (development)
npm run watch

# Run tests
npm test
# or
ng test
```

## Architecture & Structure

### Domain-Driven Design Pattern
The application follows a domain-driven architecture:
- `src/app/domains/` - Business domain modules (auth, workforce, scheduling, etc.)
- `src/app/core/` - Core application features (layout, services)
- `src/app/shared/` - Reusable components and utilities

### Component Architecture
All components are **Angular standalone** with the following conventions:
- **File naming**: `component-name.ts`, `component-name.html`, `component-name.css`
- **Exports**: Each component directory has `index.ts` for clean imports
- **Documentation**: Each component includes a `README.md` with usage examples

### Key Architectural Decisions

1. **Angular Signals**: All components use Angular Signals for reactive state management
2. **ChangeDetection OnPush**: All components use OnPush change detection strategy
3. **Zoneless**: Components are designed for Angular's zoneless future
4. **Standalone Components**: No NgModules, all components are standalone
5. **Lazy Loading**: Routes use `loadComponent()` for code splitting

### Component Structure Pattern
```
src/app/shared/ui/button/primary/
├── index.ts              # Clean exports
├── primary.ts           # Component implementation
├── primary.html         # Template
├── primary.css          # Styles
├── primary.spec.ts      # Tests
└── README.md           # Documentation with usage examples
```

### Design System Integration
- **Figma Integration**: All UI components are extracted directly from Figma designs
- **Tailwind CSS**: Uses Tailwind 4.x for all styling
- **Component Templates**: MCP templates in `src/mcp-templates/` for consistent component generation
- **Lucide Icons**: Uses `lucide-angular` for iconography

## Routing Architecture

### Lazy Loading Strategy
- Main routes in `src/app/app.routes.ts` use `loadChildren()`
- Domain routes (e.g., `auth.routes.ts`) use `loadComponent()`
- All routes include descriptive page titles

### Current Route Structure
```
/ → auth routes (login)
├── /login → Login component
└── / → Redirects to /login
```

### Navigation System
The sidebar component (`src/app/core/layout/components/sidebar/`) manages navigation:
- Dashboard (`/dashboard`)
- Personas (`/workforce`)
- Turnos (`/scheduling`)
- Reportes (`/reporting`)

## State Management

### Signals-First Approach
All components use Angular Signals for state:
```typescript
// Input signals
variant = input<ButtonVariant>('primary');
disabled = input<boolean>(false);

// State signals
isLoading = signal(false);
menuOpen = signal<boolean>(false);

// Computed signals
buttonClasses = computed(() => { ... });
```

### Event Handling
Use Angular's new `output()` API for event emission:
```typescript
menuToggled = output<boolean>();
```

## UI Component System

### Component Standards
- **Variants**: All UI components support multiple variants (primary, secondary, danger, ghost)
- **Sizes**: Support for sm, md, lg sizing
- **States**: Interactive states (hover, active, disabled, loading)
- **Responsive**: Mobile-first responsive design
- **Accessibility**: ARIA attributes and semantic HTML

### Shared UI Components (Planned)
Located in `src/app/shared/ui/`:
- Button (Primary implemented)
- Card (Planned)
- Input (Planned)
- Badge (Planned)
- Modal (Planned)

## Styling Guidelines

### Tailwind Configuration
- Uses Tailwind CSS 4.x with PostCSS
- Custom color palette matching Figma designs
- Responsive breakpoints: sm, md, lg
- Component-scoped styles in `.css` files

### Color System
From Figma design system:
- Primary: `#D97706` (amber-600)
- Primary Hover: `#92400E` (yellow-800)
- Disabled: `#9CA3AF` (gray-400)

## Development Workflow

### Creating New Components
1. Use the MCP template in `src/mcp-templates/component.template.ts`
2. Follow the established file structure pattern
3. Include comprehensive README.md with examples
4. Implement with Signals and OnPush change detection
5. Extract exact colors and measurements from Figma

### Testing Strategy
- Uses Jasmine/Karma for unit testing
- Each component includes `.spec.ts` file
- Run tests with `npm test`

### Code Quality
- TypeScript strict mode enabled
- Prettier configuration in package.json (100 char width, single quotes)
- Angular-specific HTML formatting

## Asset Management
Static assets are served from `http://localhost:3845/assets/` during development and include:
- Company logos and branding
- Navigation icons
- User avatars
- Component-specific graphics

## Key Dependencies
- **Angular**: 20.3.x (latest)
- **Tailwind CSS**: 4.x
- **Lucide Angular**: Icon system
- **RxJS**: 7.8.x
- **date-fns**: Date utility library

## Future Considerations
- The application is designed for Angular's upcoming zoneless change detection
- UI component library expansion planned
- Multi-language support scaffolded in header component
- Additional domain modules for mining operations management