[![Next.js](https://img.shields.io/badge/Next.js-14.x-black?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.x-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.x-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5)
[![CSS3](https://img.shields.io/badge/CSS3-663399?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)


# 🎮 Frontend — BK Video Juegos

Interfaz moderna y responsiva para la gestión y visualización de videojuegos.  
Construida con **Next.js (App Router)**, **TailwindCSS v4**, y conectada al backend vía API REST.

---

## ✨ Características principales

- 📱 **Diseño responsivo** con TailwindCSS v4  
- 🎨 **UI elegante tipo card** para catálogo y detalle de juegos  
- 🔗 Integración directa con el backend (`/api/games`)  
- ⚡ Renderizado híbrido: SSR + Client Components  
- 🏷️ Categorías y plataformas visibles en cada juego  
- 🔍 Página individual con imagen optimizada y layout centrado

---

## 🛠️ Tecnologías utilizadas

- [Next.js 14](https://nextjs.org/) — App Router, SSR/ISR  
- [TailwindCSS v4](https://tailwindcss.com/) — estilos modernos y utilitarios  
- [TypeScript](https://www.typescriptlang.org/) — tipado seguro  
- [React](https://react.dev/) — componentes reutilizables  
- [Postman](https://www.postman.com/) — pruebas de endpoints

---

## 🚀 Instalación y ejecución

1. Clona el repositorio:
```bash
   git clone https://github.com/tuusuario/frontend-videojuegos.git
   cd frontend-videojuegos
```

2. Instala Dependencias
```bash
    npm install
```

Configura variables de entorno (`.env.local`):
```
    NEXT_PUBLIC_API_URL=http://localhost:4000
```

4. Ejecuta el modo desarrollo:
```bash
    npm run dev
```

5. Abre en el navegador:
```
    http://localhost:3000
```

## 📂 Estructura del proyecto
```
frontend-videojuegos/
├─ app/
│   ├─ layout.tsx        # Layout global
│   ├─ page.tsx          # Catálogo de juegos
│   └─ games/[id]/page.tsx # Página individual
├─ lib/api.ts            # Funciones de fetch al backend
├─ public/               # Assets estáticos
├─ styles/               # Estilos globales
└─ README.md
```

## 🧪 Ejemplo de uso
* Catálogo: 
```
GET http://localhost:4000/api/games
```

* Detalle de juego: 
```
GET http://localhost:4000/api/games/:id
```

## 👨‍💻 Autor
Errold — Full-stack Developer 🇨🇷 Especializado en Node.js, Prisma, PostgreSQL, Next.js y TailwindCSS v4. Apasionado por la elegancia en UI y la claridad en documentación.

## ✉️ Contacto
[![GitHub](https://img.shields.io/badge/GitHub-Errold146-181717?logo=github)](https://github.com/Errold146)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-ErroldNúñezS-0A66C2?logo=linkedin)](https://linkedin.com/in/errold-núñez-sánchez) 
[![Email](https://img.shields.io/badge/Email-ErroldNúñezS-D14836?logo=gmail)](mailto:errold222@gmail.com)