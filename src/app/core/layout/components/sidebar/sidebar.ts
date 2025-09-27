import { Component, ChangeDetectionStrategy, signal, computed, input, output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, RouterLinkActive } from '@angular/router';
import {
  LucideAngularModule,
  LayoutDashboard,
  Users,
  Calendar,
  BarChart3
} from 'lucide-angular';

// Type definitions for navigation items
export interface NavigationItem {
  id: string;
  label: string;
  route: string;
  icon: any; // Lucide icon component
  description?: string;
}

// Size variants for the sidebar
export type SidebarSize = 'large' | 'medium' | 'small';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterModule, RouterLinkActive, LucideAngularModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()'
  }
})
export class Sidebar {
  // Injected services
  private router = inject(Router);

  // Input signals
  size = input<SidebarSize>('medium');
  activeItemId = input<string>('');

  // Output events
  navigationChanged = output<NavigationItem>();
  sizeChanged = output<SidebarSize>();

  // State signals
  private currentActiveId = signal<string>('');
  isExpanded = signal<boolean>(true);
  hoveredItemId = signal<string | null>(null);

  // Navigation items configuration
  readonly navigationItems: NavigationItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      route: '/dashboard',
      icon: LayoutDashboard,
      description: 'Vista general de operaciones'
    },
    {
      id: 'personas',
      label: 'Personas',
      route: '/workforce',
      icon: Users,
      description: 'Gestión de personal'
    },
    {
      id: 'turnos',
      label: 'Turnos',
      route: '/scheduling',
      icon: Calendar,
      description: 'Programación de turnos'
    },
    {
      id: 'reportes',
      label: 'Reportes',
      route: '/reporting',
      icon: BarChart3,
      description: 'Análisis y reportes'
    }
  ];

  // Icons for lucide-angular
  readonly icons = {
    LayoutDashboard,
    Users,
    Calendar,
    BarChart3
  };

  // Computed signals for dynamic classes
  hostClasses = computed(() => {
    const baseClasses = [
      'block',
      'bg-white',
      'border-r',
      'border-slate-200',
      'h-full',
      'transition-all',
      'duration-300',
      'ease-in-out'
    ];

    const widthClasses = this.isExpanded() ? 'w-64' : 'w-16';

    return [...baseClasses, widthClasses].join(' ');
  });

  navItemClasses = computed(() => {
    const sizeConfig = this.getSizeConfig();

    return (itemId: string) => {
      const isActive = this.isItemActive(itemId);
      const isHovered = this.hoveredItemId() === itemId;

      const baseClasses = [
        'flex',
        'items-center',
        'w-full',
        'transition-all',
        'duration-200',
        'rounded-lg',
        'cursor-pointer',
        'group'
      ];

      // Size-specific classes
      const sizeClasses = [
        sizeConfig.padding,
        sizeConfig.gap,
        sizeConfig.fontSize
      ];

      // State-based classes
      const stateClasses = [];

      if (isActive) {
        stateClasses.push(
          'bg-blue-100',     // #DBEAFE
          'text-sky-900',    // #024A70
          'font-medium'
        );
      } else {
        stateClasses.push(
          'text-sky-950',    // #052F4A
          'hover:bg-slate-50'
        );
      }

      if (isHovered && !isActive) {
        stateClasses.push('bg-slate-50');
      }

      return [...baseClasses, ...sizeClasses, ...stateClasses].join(' ');
    };
  });

  iconClasses = computed(() => {
    const sizeConfig = this.getSizeConfig();

    return (itemId: string) => {
      const isActive = this.isItemActive(itemId);

      const baseClasses = [
        'shrink-0',
        'transition-colors',
        'duration-200'
      ];

      const sizeClasses = [sizeConfig.iconSize];

      const colorClasses = isActive
        ? ['text-sky-900']     // #024A70
        : ['text-sky-950', 'group-hover:text-sky-800'];

      return [...baseClasses, ...sizeClasses, ...colorClasses].join(' ');
    };
  });

  labelClasses = computed(() => {
    const sizeConfig = this.getSizeConfig();

    return (itemId: string) => {
      const isActive = this.isItemActive(itemId);

      const baseClasses = [
        'transition-all',
        'duration-200',
        'whitespace-nowrap'
      ];

      const visibilityClasses = this.isExpanded()
        ? ['opacity-100', 'translate-x-0']
        : ['opacity-0', 'translate-x-[-10px]', 'pointer-events-none'];

      const weightClasses = isActive ? ['font-medium'] : ['font-normal'];

      return [...baseClasses, ...visibilityClasses, ...weightClasses].join(' ');
    };
  });

  // Lifecycle
  constructor() {
    // Initialize active item based on current route
    this.initializeActiveItem();
  }

  // Helper methods
  private getSizeConfig() {
    const sizeConfigs = {
      large: {
        fontSize: 'text-base',      // 16px
        iconSize: 'w-[16.667px] h-[16.667px]',
        gap: 'gap-2',                // 8px
        padding: 'px-3 py-3'
      },
      medium: {
        fontSize: 'text-sm',         // 14px
        iconSize: 'w-[13.5px] h-[13.5px]',
        gap: 'gap-1.5',              // 6px
        padding: 'px-3 py-2.5'
      },
      small: {
        fontSize: 'text-xs',         // 12px
        iconSize: 'w-[10.667px] h-[10.667px]',
        gap: 'gap-1',                // 4px
        padding: 'px-2 py-2'
      }
    };

    return sizeConfigs[this.size()];
  }

  isItemActive(itemId: string): boolean {
    // Check if explicitly set via input
    if (this.activeItemId()) {
      return this.activeItemId() === itemId;
    }

    // Check against current route
    const item = this.navigationItems.find(nav => nav.id === itemId);
    return item ? this.router.isActive(item.route, {
      paths: 'subset',
      queryParams: 'ignored',
      fragment: 'ignored',
      matrixParams: 'ignored'
    }) : false;
  }

  private initializeActiveItem(): void {
    const currentUrl = this.router.url;
    const activeItem = this.navigationItems.find(item =>
      currentUrl.startsWith(item.route)
    );

    if (activeItem) {
      this.currentActiveId.set(activeItem.id);
    }
  }

  // Public methods
  navigateToItem(item: NavigationItem): void {
    this.currentActiveId.set(item.id);
    this.navigationChanged.emit(item);
    this.router.navigate([item.route]);
  }

  toggleExpanded(): void {
    this.isExpanded.update(current => !current);
  }

  setSize(size: SidebarSize): void {
    this.sizeChanged.emit(size);
  }

  setHoveredItem(itemId: string | null): void {
    this.hoveredItemId.set(itemId);
  }
}
