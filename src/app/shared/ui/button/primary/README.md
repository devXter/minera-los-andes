# Primary Button Component

**Extraído directamente de Figma con todas las variantes y tamaños.**

## 🎯 Características Implementadas

### ✅ **Extraído de Figma Design System**
- **Variantes**: Primary, Secondary, Danger, Ghost
- **Tamaños**: Small (sm), Medium (md), Large (lg)
- **Estados**: Default, Hover, Disabled, Loading
- **Colores exactos** extraídos de Figma
- **Medidas precisas** de padding y tamaños

### ✅ **Angular Zoneless Signals Support**
```typescript
// Inputs usando signals
variant = input<ButtonVariant>('primary');
size = input<ButtonSize>('md');
disabled = input<boolean>(false);
showIcon = input<boolean>(false);

// State signals
isLoading = signal(false);

// Computed styles
buttonClasses = computed(() => { ... });
```

### ✅ **Estados Interactivos**
- **Hover**: Cambio de color y sombra (extraído de Figma)
- **Focus**: Ring de enfoque con colores correctos
- **Disabled**: Grises según especificación de Figma
- **Loading**: Spinner animado con texto "Cargando..."

### ✅ **Íconos**
- **Calendar icon** extraído de Figma
- **Tamaños dinámicos** según el size del botón
- **Opcional** via `[showIcon]="true"`

## 🎨 **Colores Exactos de Figma**

### Primary Variant
- **Background**: `#D97706` (Extended/amber/600)
- **Hover**: `#92400E` (Default/yellow/800)
- **Disabled**: `#9CA3AF` (Default/gray/400)

### Tamaños y Tipografías
- **Small**: 14px text, 20px line-height
- **Medium**: 16px text, 24px line-height  
- **Large**: 18px text, 28px line-height
- **Padding**: `px-[14px] py-[8px]` (exacto de Figma)

## 🚀 **Uso**

### Básico
```html
<app-primary-button>Botón</app-primary-button>
```

### Con variantes, tamaños y anchos
```html
<app-primary-button variant="primary" size="lg">Primario Grande</app-primary-button>
<app-primary-button variant="secondary" size="md">Secundario</app-primary-button>
<app-primary-button variant="danger" size="sm">Peligro Pequeño</app-primary-button>
<app-primary-button variant="ghost">Fantasma</app-primary-button>

<!-- Opciones de ancho -->
<app-primary-button width="auto">Ancho automático</app-primary-button>
<app-primary-button width="full">Ancho completo</app-primary-button>
<app-primary-button width="fit">Ajustado al contenido</app-primary-button>
```

### Con íconos
```html
<app-primary-button [showIcon]="true">Con Ícono</app-primary-button>
```

### Estados especiales
```html
<app-primary-button [disabled]="true">Deshabilitado</app-primary-button>
<app-primary-button type="submit">Submit Form</app-primary-button>
```

### Control de loading
```typescript
export class MyComponent {
  buttonRef = viewChild(PrimaryButtonComponent);
  
  async handleSubmit() {
    this.buttonRef()?.setLoading(true);
    try {
      await this.submitForm();
    } finally {
      this.buttonRef()?.setLoading(false);
    }
  }
}
```

## 📋 **Props Disponibles**

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'danger' \| 'ghost'` | `'primary'` | Variante del botón |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tamaño del botón |
| `width` | `'auto' \| 'full' \| 'fit'` | `'auto'` | Comportamiento del ancho |
| `disabled` | `boolean` | `false` | Estado deshabilitado |
| `showIcon` | `boolean` | `false` | Mostrar ícono de calendario |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Tipo de botón HTML |

## 📝 **Métodos**

| Método | Descripción |
|--------|-------------|
| `setLoading(loading: boolean)` | Controla el estado de carga |
| `handleClick()` | Manejador interno de clicks |

## 🎯 **Características Técnicas**

- **Standalone Component** ✅
- **ChangeDetection OnPush** ✅
- **Zoneless Signals** ✅
- **Tailwind CSS only** ✅
- **Pixel-perfect Figma** ✅
- **TypeScript strict** ✅
- **Accessibility compliant** ✅

## 📐 **Opciones de Ancho Detalladas**

### `width="auto"` (Default)
- **Comportamiento**: Se ajusta al contenido del botón
- **Uso**: Botones estándar, grupos de botones, acciones inline
- **CSS Result**: `inline-block` sin restricciones de ancho

### `width="full"`  
- **Comportamiento**: Ocupa todo el ancho del contenedor padre
- **Uso**: Formularios, CTAs principales, botones de tarjetas
- **CSS Result**: `block w-full` + `w-full` en el botón interno

### `width="fit"`
- **Comportamiento**: Se ajusta exactamente al contenido (similar a auto)
- **Uso**: Cuando necesitas control preciso del tamaño
- **CSS Result**: `inline-block` + `w-fit` en el botón interno

## 💡 **Casos de Uso Recomendados**

### Formularios de Login
```html
<!-- Botón de ancho completo para formularios -->
<app-primary-button width="full" type="submit">Iniciar Sesión</app-primary-button>
```

### Grupos de Acciones
```html
<!-- Botones que se ajustan a su contenido -->
<app-primary-button width="auto" variant="secondary">Cancelar</app-primary-button>
<app-primary-button width="auto" variant="primary">Confirmar</app-primary-button>
```

### Cards y Contenedores
```html
<!-- Botón que ocupa todo el ancho de la tarjeta -->
<div class="card">
  <app-primary-button width="full" size="sm">Ver Detalles</app-primary-button>
</div>
```

## 🔧 **Personalización**

El componente respeta completamente el diseño de Figma y no requiere personalización adicional. Todas las variantes, tamaños y estados están implementados según las especificaciones extraídas.

Si necesitas variantes adicionales, puedes extender los tipos y agregar las clases correspondientes en los arrays `variantClasses`, `sizeClasses` o `widthClasses`.
