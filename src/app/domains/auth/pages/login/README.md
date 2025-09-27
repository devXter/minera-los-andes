# Login Component

Pantalla de login creada siguiendo exactamente el diseño de Figma.

## 🎯 Características Implementadas

### ✅ Diseño Pixel-Perfect de Figma
- **Card principal**: 448x584px con sombras exactas
- **Colores exactos**: 
  - Azul: `#193CB8` (blue-800)
  - Naranja: `#E17100` (amber-600) 
  - Grises: `#364153`, `#99A1AF`, `#4A5565`
- **Tipografías Inter**: Bold 24px, Medium 14px, SemiBold 14px, Regular 14px
- **Espaciados**: gaps de 25px (6 en Tailwind), paddings exactos

### ✅ Componentes y Funcionalidad
- **ButtonComponent**: Integrado desde `@shared/ui/button`
- **Formulario reactivo**: Con validaciones
- **Estados**: Loading, error, success
- **Signals**: Para manejo de estado moderno
- **Control Flow**: `@if` nativo de Angular

### ✅ Estructura HTML Exacta
```html
<!-- Card 448x584px -->
<div class="w-[448px] h-[584px]">
  <!-- Ícono 64x64px con fondo #193CB8 -->
  <!-- Título w-[227px] -->
  <!-- Formulario w-[384px] -->
  <!-- Inputs h-[50px] -->
  <!-- Botón w-[384px] h-[48px] -->
  <!-- Footer -->
</div>
```

## 🚀 Uso

```typescript
// En las rutas
{
  path: 'login',
  loadComponent: () => import('./domains/auth/pages/login/login').then(m => m.Login)
}

// En componente
<app-login></app-login>
```

## 📋 Elementos del Diseño

1. **Ícono minería**: SVG en contenedor azul 64x64px
2. **Título**: "Minera Los Andes" - Inter Bold 24px
3. **Subtítulo**: "Sistema de Gestión de Turnos" - Inter Medium 14px
4. **Input Usuario**: Placeholder "Ingrese su usuario"
5. **Input Contraseña**: Placeholder "Ingrese su contraseña" 
6. **Checkbox**: "Recordar sesión"
7. **Botón**: ButtonComponent con "Iniciar Sesión"
8. **Link**: "¿Olvidaste tu contraseña?" en azul
9. **Footer**: Copyright con año 2024

## 🎨 Colores Figma
- `#193CB8` - Azul principal (ícono, links, focus)
- `#E17100` - Naranja botón (amber-600)
- `#364153` - Gris texto principal
- `#99A1AF` - Gris placeholder
- `#4A5565` - Gris footer
- `#F3F4F6` - Gris fondo (gray-100)

## ✨ Características Técnicas
- Standalone component
- ChangeDetection OnPush
- Formulario reactivo con validaciones
- Signals para estado
- TypeScript estricto
- Accesibilidad completa
- Responsive (mantiene proporciones)
- **UX Optimizada**: Mensajes de error con espacio reservado fijo (no altera dimensiones de la card)
