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

##  Funcionalidad

**Pagina inicial (Lista de Tareas)**
```
![Lista de Tareas](img/image.png)
```

**Tarea individual**
```
![Tarea individual](img/image-1.png)
```

**Lista filtro de Categorias**
- Esta lista se puede desplazar de izquierda a derecha
```
![Catgorias](img/image-2.png)
```

**Filtro multiple**
- Cuenta con filtro multiple
```
![Categorias](img/image-3.png)
```

**Boton de Creación de Tarea**
```
![alt text](img/image-4.png)
```

**Formulario de creación de tarea**
```
![Formulario tarea](img/image-5.png)
```

**Eliminación de tarea**
- Desplazando a la izquierda se genera la eliminacion de la tarea
```
![alt text](img/image-6.png)
```
```
![alt text](img/image-7.png)
```

**Misión cumplida**
- Desplazando a la derecha se genera la culminación de la tarea
```
![alt text](img/image-8.png)
```
```
![alt text](img/image-9.png)
```

**Listado de categorias**
```
![Categorias](img/image-10.png)
```

**Creación de categoria**
- De la misma forma que se creo la tarea 
```
![alt text](img/image-11.png)
```

**Formulario de creacion de la categoria**
```
![alt text](img/image-12.png)
```

**Eliminación de la categoria**
- Desplazando a la derecha se visualiza un boton para la eliminación de la categoria
```
![alt text](img/image-13.png)
```
```
![alt text](img/image-14.png)
```

**Edición de la categoria**
- Desplazando a la izquierda se visualiza un boton para la edicion de la categoria
```
![alt text](img/image-15.png)
```
```
![alt text](img/image-16.png)
```


##  Instalación y Configuración

### Prerrequisitos
- Node.js 18+ 
- Java 21 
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
```

### Ejecutar en Desarrollo
```bash
# Servidor de desarrollo Ionic
ionic serve

```

### Build para Producción
```bash
# Build web
npm run build --configuration production

# Build para Android

# Sincronizar los archivos del proyecto
npx cap sync

# Agregar la libreria de capacitor para android
npx cap add android

# Syncronizar los archivos generados para android 
npx cap sync android

# Ejecutar emulador en dispositivo virtual para android
npx cap run android 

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


###  Móvil Nativo

#### Android
```bash
# Build APK para testing
ionic capacitor build android

# Ejecutar APP en Android
ionic capacitor run android -l --external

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
