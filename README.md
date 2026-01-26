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

## SDK adjunto en la raiz del proyecto
```
/app-debug.apk
```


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

## Funcionalidad de la Aplicación

### Página inicial – Lista de tareas
Vista principal donde se muestran todas las tareas creadas.

![Lista de Tareas](img/image.png)

---

### Tarea individual
Cada tarea se presenta como un elemento independiente, mostrando su información básica.

![Tarea individual](img/image-1.png)

---

### Lista de categorías (filtro horizontal)
Listado de categorías disponible para filtrar tareas.  
La lista se puede desplazar horizontalmente de izquierda a derecha.

![Categorías](img/image-2.png)

---

### Filtro múltiple por categorías
Permite seleccionar una o varias categorías para filtrar las tareas de forma combinada.

![Filtro múltiple](img/image-3.png)

---

### Botón de creación de tarea
Botón flotante que permite acceder al formulario de creación de una nueva tarea.

![Botón crear tarea](img/image-4.png)

---

### Formulario de creación de tarea
Formulario donde se ingresan los datos necesarios para crear una tarea, incluyendo su categoría.

![Formulario tarea](img/image-5.png)

---

### Eliminación de tarea
Deslizando una tarea hacia la izquierda, se habilita la opción para eliminarla.

![Eliminar tarea](img/image-6.png)  
![Eliminar tarea confirmación](img/image-7.png)

---

### Misión cumplida (tarea completada)
Deslizando una tarea hacia la derecha, se marca como completada.

![Tarea completada](img/image-8.png)  
![Confirmación tarea completada](img/image-9.png)

---

## Gestión de Categorías

### Listado de categorías
Vista donde se muestran todas las categorías disponibles en la aplicación.

![Listado de categorías](img/image-10.png)

---

### Creación de categoría
La creación de categorías se realiza de forma similar a la creación de tareas.

![Crear categoría](img/image-11.png)

---

### Formulario de creación de categoría
Formulario para definir los datos de una nueva categoría.

![Formulario categoría](img/image-12.png)

---

### Eliminación de categoría
Deslizando una categoría hacia la derecha, se muestra el botón para eliminarla.

![Eliminar categoría](img/image-13.png)  
![Confirmación eliminación](img/image-14.png)

---

### Edición de categoría
Deslizando una categoría hacia la izquierda, se habilita el botón para editarla.

![Editar categoría](img/image-15.png)  
![Formulario edición](img/image-16.png)
![alt text](img/image-17.png)

## Funcionalidad
- Video de la funcionalidad del aplicativo 
[Ver video en Google Drive]([https://drive.google.com/file/d/VIDEO_ID/view](https://drive.google.com/file/d/13zUVjp9u81ByrLXy2Xr9FcZ_UNHi2Y4z/view?usp=drive_link))


- Cerrar, abrir y ya estan los cambios en visualizados
![Editar categoría](img/Screenshot_2026-01-24-23-30-09-81_2296933d8dceabb95a29c106f8c4543f.jpg)
![Editar categoría](img/Screenshot_2026-01-24-23-30-13-57_2296933d8dceabb95a29c106f8c4543f.jpg)
![Editar categoría](img/Screenshot_2026-01-24-23-30-19-93_2296933d8dceabb95a29c106f8c4543f.jpg)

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
