# Sistema Gamificado de Gestión de Misiones (Tareas)

[![Angular](https://img.shields.io/badge/Angular-17+-red.svg?style=for-the-badge&logo=angular)](https://angular.dev/)
[![Ionic](https://img.shields.io/badge/Ionic-8+-blue.svg?style=for-the-badge&logo=ionic)](https://ionicframework.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue.svg?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3+-38B2AC.svg?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)

## Descripción del Proyecto

Aplicación móvil para la gestión de tareas y misiones diarias. Transforma las tareas aburridas en emocionantes "quests" con experiencia (XP), niveles de dificultad y efectos visuales inspirados en videojuegos.

### Propósito Principal

Convertir la gestión de tareas personales en una experiencia atractiva y motivadora utilizando mecánicas de videojuegos como:
- Sistema de niveles y experiencia
- Misiones con diferentes categorías (Reinos)
- Recompensas y badges desbloqueables
- Interacciones táctiles fluidas y animaciones

## Arquitectura Técnica

### Frontend Stack
- **Framework**: Angular 20+ con standalone components
- **Mobile UI**: Ionic 8+ con Capacitor para despliegue nativo
- **Estilos**: TailwindCSS + CSS custom con efectos glassmorphism y neón
- **Gestos**: Ionic Gesture Controller para interacciones swipe

### Arquitectura de Componentes
```
src/app/
├── common/
│   ├── models/          # TypeScript interfaces y tipos
│   └── services/        # Servicios compartidos
├── components/
│   ├── quest-cards/     # Visualización de misiones
│   ├── edits/
│   │   └── new-quest/   # Formulario crear/editar
│   ├── categories/       # Selección de categorías
│   └── shared/          # Componentes reutilizables
├── pages/               # Páginas principales de la app
└── assets/              # Recursos estáticos
```

## Características Principales

###  Sistema de Misiones (Quests)
- Creación de misiones con título, descripción y categoría
- Sistema de dificultad (Fácil, Medio, Difícil) con visual de llamas
- Estados de misión: Pendiente, En Progreso, Completada
- Sistema de categorías: Desarrollo, Diseño, Marketing, etc.

###  Sistema Visual Gamificado
- **Efectos Glassmorphism**: Fondos translúcidos con desenfoque
- **Efectos Neón**: Bordes brillantes con colores temáticos
- **Reinos Temáticos**: Reinos visuales con colores únicos
- **Animaciones Fluidas**: Transiciones suaves y microinteracciones
- **Gestos Táctiles**: Swipe para completar/eliminar misiones
- **Responsive Design**: Optimizado para móviles y tablets

### Gestión de Datos
- **LocalStorage**: Persistencia local automática
- **Servicios Centralizados**: QuestService con operaciones CRUD
- **TypeScript Full**: Tipado estricto en todo el proyecto

### Características Técnicas
- **Standalone Components**: Angular 20+ sin NgModules
- **Change Detection Strategy**: OnPush para optimización
- **Lazy Loading**: Carga bajo demanda de componentes
- **Error Handling**: Manejo robusto de errores
- **Accessibility**: Estructura semántica HTML5

##  Instalación y Configuración

### Prerrequisitos
- Node.js 18+ 
- npm 9+ o yarn 1.22+
- Android Studio / Xcode (para desarrollo nativo)

### Clonar e Instalar
```bash
# Clonar el repositorio
git clone https://github.com/MiguelAPalaciosC/tareas.git
cd questforge

# Instalar dependencias
npm install

# O con yarn
yarn install
```

### Variables de Entorno
```bash
# Copiar archivo de entorno
cp src/environments/environment.example.ts src/environments/environment.ts

# Configurar si es necesario
# (Por ahora no requiere variables de entorno específicas)
```

### Ejecutar en Desarrollo
```bash
# Servidor de desarrollo Ionic
npm run ionic:serve

# O con livereload
npm run ionic:serve -- --livereload

# Ejecutar en emulador
npm run ionic:run android
npm run ionic:run ios
```

### Build para Producción
```bash
# Build web
npm run build

# Build para Android
npm run build:android

# Build para iOS
npm run build:ios

# Generar PWA
npm run build:pwa
```

## Arquitectura de Componentes

### Componentes Principales

#### QuestCardsComponent
- **Propósito**: Visualización y gestión de misiones (Tareas)
- **Características**:
  - Gestos swipe para completar/eliminar
  - Skeleton loading durante carga de datos
  - Efectos visuales de completado
  - Sistema de estrella de dificultad
- **Tecnologías**: ViewChild, Gesture Controller

#### NewQuestComponent  
- **Propósito**: Formulario crear/editar misiones
- **Características**:
  - Validación de formulario en tiempo real
  - Selector de reinos con efectos neón
  - Sistema de categoría con componente horizontal
- **Tecnologías**: Forms, Template-driven, AlertController

#### CardCategoryHorizontallyComponent
- **Propósito**: Selector visual de categorías
- **Características**:
  - Scroll horizontal con categorías visuales
  - Selección única o múltiple
  - Emisión de eventos al componente padre
  - Diseño consistente con el sistema visual
- **Tecnologías**: @Input/@Output patterns, EventEmitter

### Servicios

#### QuestService
- **Propósito**: Gestión centralizada de misiones
- **Operaciones CRUD**:
  ```typescript
  createQuest(questData): Quest
  updateQuest(id, updates): Quest | null
  deleteQuest(id): boolean
  getQuestById(id): Quest | undefined
  getAllQuests(): Quest[]
  ```
- **Patrón Observable**: Subject para notificaciones de cambios
- **Persistencia**: LocalStorage automático

## Testing y Calidad

### Estrategia de Testing
```bash
# Ejecutar tests unitarios
npm run test

# Tests con cobertura
npm run test:coverage

# Tests e2e con Cypress
npm run e2e
```

###  Móvil Nativo

#### Android
```bash
# Build APK para testing
ionic capacitor build android

# Build AAB para Google Play
ionic capacitor build android --prod

```

#### iOS
```bash
# Build para Xcode
ionic capacitor build ios

# Abrir en Xcode
npx cap open ios

```

## Desarrollo

- **[Miguel Andrés Palacios Cárdenas]** - *Full Stack Developer* & *UI/UX Designer*
- **[Miguel Andrés Palacios Cárdenas]** - *Mobile Developer*

## Contacto

- **Email**: [a.mapc49@gmail.com]
- **GitHub**: [[github.com/MiguelAPalaciosC](https://github.com/MiguelAPalaciosC)]
