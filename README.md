# Zona Gamer

Una tienda de videojuegos moderna construida con React, TypeScript, Vite y Express.

## 🚀 Características

- **Frontend**: React 18 + React Router 6 (SPA) + TypeScript + Vite + TailwindCSS 3
- **Backend**: Express server integrado
- **UI Components**: Radix UI + TailwindCSS 3 + Lucide React icons
- **Testing**: Vitest

## 📦 Instalación

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev

# Build de producción
pnpm build

# Iniciar servidor de producción
pnpm start
```

## 🛠️ Scripts Disponibles

- `pnpm dev` - Inicia el servidor de desarrollo (puerto 8080)
- `pnpm build` - Build de producción
- `pnpm start` - Inicia el servidor de producción
- `pnpm test` - Ejecuta los tests con Vitest
- `pnpm typecheck` - Valida TypeScript

## 📁 Estructura del Proyecto

```
client/          # React SPA frontend
├── pages/       # Componentes de rutas
├── components/  # Componentes UI
└── App.tsx      # Punto de entrada y configuración de rutas

server/          # Express API backend
├── index.ts     # Configuración del servidor
└── routes/      # Handlers de API

shared/          # Tipos compartidos entre client y server
└── api.ts       # Interfaces de API
```

## 🎨 Tecnologías

- React 18
- TypeScript
- Vite
- Express
- TailwindCSS 3
- Radix UI
- React Router 6
- Vitest

## 🚀 Despliegue

### Vercel (Recomendado)

1. **Instala Vercel CLI** (opcional, también puedes usar la interfaz web):
   ```bash
   npm i -g vercel
   ```

2. **Despliega el proyecto**:
   ```bash
   vercel
   ```
   
   O conecta tu repositorio de GitHub directamente desde [vercel.com](https://vercel.com)

3. **Configuración automática**:
   - Vercel detectará automáticamente el `vercel.json`
   - El build se ejecutará automáticamente
   - Las rutas API estarán disponibles en `/api/*`

### Netlify

El proyecto también está configurado para Netlify. Simplemente conecta tu repositorio desde [netlify.com](https://netlify.com)

## 📝 Licencia

Este proyecto es privado.

