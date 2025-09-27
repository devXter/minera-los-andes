import { Component, ChangeDetectionStrategy, computed, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonWidth = 'auto' | 'full' | 'fit';

@Component({
  selector: 'app-primary-button',
  template: `
    <button
      [class]="buttonClasses()"
      [disabled]="disabled() || isLoading()"
      [type]="type()"
      (click)="handleClick()"
    >
      @if (isLoading()) {
        <!-- Loading spinner -->
        <svg class="animate-spin h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="m15.91 11.672a1 1 0 1 0-1.82.832l.94 2.068a1 1 0 0 0 1.82-.832l-.94-2.068zM9.09 11.672a1 1 0 1 1 1.82.832l-.94 2.068a1 1 0 1 1-1.82-.832l.94-2.068z"></path>
        </svg>
        <span>Cargando...</span>
      } @else {
        @if (showIcon()) {
          <!-- Calendar icon from Figma -->
          <svg class="shrink-0" [class]="iconSizeClasses()" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" stroke-width="2" fill="none"/>
            <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" stroke-width="2"/>
            <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" stroke-width="2"/>
            <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" stroke-width="2"/>
            <polyline points="9,14 11,16 15,12" stroke="currentColor" stroke-width="2" fill="none"/>
          </svg>
        }
        <ng-content></ng-content>
      }
    </button>
  `,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()'
  }
})
export class PrimaryButtonComponent {
  // Inputs usando signals (Zoneless support)
  variant = input<ButtonVariant>('primary');
  size = input<ButtonSize>('md');
  width = input<ButtonWidth>('auto');
  disabled = input<boolean>(false);
  showIcon = input<boolean>(false);
  type = input<'button' | 'submit' | 'reset'>('button');

  // Internal state signals
  isLoading = signal(false);

  // Computed para las clases CSS basadas en Figma
  buttonClasses = computed(() => {
    const baseClasses = [
      'inline-flex',
      'items-center',
      'justify-center',
      'gap-2',
      'font-normal',
      'rounded-lg',
      'transition-all',
      'duration-200',
      'ease-in-out',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-2',
      'disabled:cursor-not-allowed',
      'disabled:opacity-50',
      'relative',
      'overflow-hidden'
    ];

    // Clases de ancho
    const widthClasses = {
      auto: [], // Ancho automático basado en contenido (default Figma)
      full: ['w-full'], // Ocupa todo el ancho del contenedor
      fit: ['w-fit'] // Se ajusta exactamente al contenido
    };

    // Tamaños exactos de Figma
    const sizeClasses = {
      sm: ['px-[14px]', 'py-[8px]', 'text-sm', 'leading-5'], // Small: 14px text, 20px line-height
      md: ['px-[14px]', 'py-[8px]', 'text-base', 'leading-6'], // Medium: 16px text, 24px line-height
      lg: ['px-[14px]', 'py-[8px]', 'text-lg', 'leading-7'] // Large: 18px text, 28px line-height
    };

    // Variantes basadas en los colores extraídos de Figma
    const variantClasses = {
      primary: [
        'bg-amber-600', // #D97706 - Extended/amber/600
        'text-white',
        'border-transparent',
        'hover:bg-amber-800', // #92400E - Default/yellow/800 (hover state)
        'hover:shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]',
        'focus:ring-amber-500',
        'disabled:bg-gray-400', // #9CA3AF - Default/gray/400
        'disabled:text-slate-200', // #E2E8F0 - slate/200
        'disabled:hover:bg-gray-400',
        'disabled:hover:shadow-none'
      ],
      secondary: [
        'bg-white',
        'text-amber-600',
        'border',
        'border-amber-600',
        'hover:bg-amber-50',
        'hover:border-amber-700',
        'hover:shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]',
        'focus:ring-amber-500',
        'disabled:bg-gray-100',
        'disabled:text-gray-400',
        'disabled:border-gray-300',
        'disabled:hover:bg-gray-100',
        'disabled:hover:shadow-none'
      ],
      danger: [
        'bg-red-600',
        'text-white',
        'border-transparent',
        'hover:bg-red-800',
        'hover:shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]',
        'focus:ring-red-500',
        'disabled:bg-gray-400',
        'disabled:text-slate-200',
        'disabled:hover:bg-gray-400',
        'disabled:hover:shadow-none'
      ],
      ghost: [
        'bg-transparent',
        'text-amber-600',
        'border-transparent',
        'hover:bg-amber-100',
        'hover:text-amber-700',
        'focus:ring-amber-500',
        'disabled:text-gray-400',
        'disabled:hover:bg-transparent'
      ]
    };

    return [
      ...baseClasses,
      ...widthClasses[this.width()],
      ...sizeClasses[this.size()],
      ...variantClasses[this.variant()]
    ].join(' ');
  });

  // Computed para el tamaño del ícono
  iconSizeClasses = computed(() => {
    const iconSizes = {
      sm: 'w-[16.667px] h-[16.667px]', // Small icon size from Figma
      md: 'w-6 h-6', // 24px - Medium icon size from Figma
      lg: 'w-6 h-6'  // 24px - Large icon size from Figma
    };

    return iconSizes[this.size()];
  });

  // Computed para las clases del host
  hostClasses = computed(() => {
    const hostWidthClasses = {
      auto: 'inline-block', // Default: se ajusta al contenido
      full: 'block w-full', // Bloque completo que ocupa todo el ancho
      fit: 'inline-block'   // Inline-block que se ajusta al contenido
    };

    return hostWidthClasses[this.width()];
  });

  // Method to handle loading state
  setLoading(loading: boolean): void {
    this.isLoading.set(loading);
  }

  // Click handler
  handleClick(): void {
    if (!this.disabled() && !this.isLoading()) {
      // Emit click event or handle click logic
      console.log('Button clicked:', {
        variant: this.variant(),
        size: this.size(),
        disabled: this.disabled()
      });
    }
  }
}
