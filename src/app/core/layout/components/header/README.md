# Header Component

## Descripción

Componente de cabecera principal para la aplicación Minera Los Andes, implementado con Angular y compatible con el sistema de detección de cambios Zoneless.

## Características

### Estructura
- **Sección izquierda**: Menú hamburguesa + Logo con nombre de empresa 'Minera Los Andes' + subtítulo 'Faena Principal - Sector Norte'
- **Sección derecha**: Campana de notificaciones (con punto rojo) + Avatar de usuario 'Juan Díaz' + flecha dropdown

### Comportamiento Responsivo
- **Móvil**: Muestra hamburguesa, logo compacto, oculta texto del subtítulo
- **Escritorio**: Muestra todos los elementos con texto completo

### Estado y Señales
- `menuOpen`: signal<boolean> - Estado del menú hamburguesa
- `notificationActive`: signal<boolean> - Indicador de punto rojo en notificaciones
- `userMenuOpen`: signal<boolean> - Estado del dropdown del usuario

### Eventos
- `menuToggled`: Output que emite cuando se hace clic en el menú hamburguesa

## Uso

```typescript
import { Header } from './core/layout/components/header';

@Component({
  imports: [Header],
  template: `
    <app-header (menuToggled)="onMenuToggled($event)"></app-header>
  `
})
export class MyComponent {
  onMenuToggled(isOpen: boolean) {
    console.log('Menu state:', isOpen);
  }
}
```

## Dependencias

- `@angular/core` - Para componentes y señales
- `@angular/common` - Para directivas estructurales (@if)
- `lucide-angular` - Para iconos (Menu, Bell, ChevronDown)
- `tailwindcss` - Para estilos

## Estilos

- Fondo blanco con borde inferior sutil
- Altura: 64px (16 unidades de espaciado)
- Padding horizontal: px-4 md:px-6
- Color del logo: #1e40af (blue-700)
- Estados interactivos con transiciones suaves

## Iconos Utilizados

- **Menu**: Icono hamburguesa para navegación móvil
- **Bell**: Campana de notificaciones con indicador de estado
- **ChevronDown**: Flecha para dropdown del usuario (rota al abrir)

## Accesibilidad

- Elementos semánticos (header, button)
- Atributos aria-label en botones
- Estados de focus visible
- Navegación por teclado
- Contraste de colores WCAG

## Assets

El componente utiliza assets servidos desde Figma en localhost:
- Logo de la empresa: SVG desde Figma
- Avatar del usuario: Imagen desde Figma

Estos assets se actualizan automáticamente cuando se extraen desde Figma.
