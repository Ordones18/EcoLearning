# EcoLearning

Plataforma web interactiva de educación ambiental y ecoturismo enfocada en la conservación del páramo, los nidos de lectura y la integración tecnológica sostenible. Presenta la visión del proyecto, planos arquitectónicos, impacto ambiental, recursos tecnológicos y un planificador de visitas.

## Características principales

- **Experiencia interactiva por secciones:** Navegación fluida entre Hero, Visión, Nidos de Lectura, Tecnología, Impacto Ambiental, Planos y Planificador de Visitas.
- **Planificador de visitas:** Módulo interactivo para explorar y organizar recorridos educativos y ecológicos.
- **Galería de planos y arquitectura:** Visualización de planos arquitectónicos (`plano1`–`plano4`) y prototipos de nidos de lectura.
- **Diseño moderno y responsivo:** Interfaz construida con **Tailwind CSS** e iconografía **Lucide React** sobre **React + TypeScript**.

## Stack tecnológico

- **Lenguaje:** TypeScript 5.5
- **Frontend y UI:** React 18, Tailwind CSS 3.4, Lucide React
- **Build y Calidad de Código:** Vite 5.4, ESLint 9, PostCSS, Autoprefixer

## Estructura del proyecto

```text
EcoLearning/
├── public/
│   └── images/                 # Recursos gráficos, planos y fotografías
├── src/
│   ├── components/             # Componentes modulares de cada sección
│   │   ├── Navigation.tsx
│   │   ├── HeroSection.tsx
│   │   ├── VisionSection.tsx
│   │   ├── NidosLectura.tsx
│   │   ├── Tecnologia.tsx
│   │   ├── ImpactoAmbiental.tsx
│   │   ├── PlanificadorVisitas.tsx
│   │   ├── Planos.tsx
│   │   └── Footer.tsx
│   ├── App.tsx                 # Componente raíz y navegación entre secciones
│   ├── main.tsx                # Punto de entrada de React
│   └── index.css               # Estilos globales y directivas Tailwind
├── index.html                  # Plantilla HTML principal
├── package.json                # Dependencias y scripts de npm
├── tailwind.config.js          # Configuración de Tailwind CSS
└── vite.config.ts              # Configuración de Vite
```

## Capturas de pantalla

<img width="1874" height="935" alt="image" src="https://github.com/user-attachments/assets/eac454ac-dbe2-4813-b04e-cb2bc22b0105" />
<img width="1904" height="939" alt="image" src="https://github.com/user-attachments/assets/7139a27e-c759-4486-a4b4-c8d02f69cbe3" />
<img width="1861" height="944" alt="image" src="https://github.com/user-attachments/assets/5fdc9b42-8729-48f0-849e-4a9905a815d6" />



## Instalación y ejecución local

1. **Clonar el repositorio y acceder al directorio:**
```bash
git clone https://github.com/Ordones18/EcoLearning.git
cd EcoLearning
```

2. **Instalar dependencias:**
```bash
npm install
```

3. **Iniciar el servidor de desarrollo:**
```bash
npm run dev
```

4. **Compilar para producción (opcional):**
```bash
npm run build
```

## Autor

**Luis Gonzalo Ordoñez Yaguana** — Ciencia de Datos e IA (UNACH) | [LinkedIn](https://www.linkedin.com/in/luisordonez25) | [GitHub](https://github.com/Ordones18)
