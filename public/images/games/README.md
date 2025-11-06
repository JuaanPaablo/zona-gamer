# Imágenes de Juegos

Coloca aquí todas las imágenes de los juegos que quieras usar en la página principal.

## Estructura recomendada

Puedes organizar las imágenes con nombres descriptivos, por ejemplo:
- `dragons-dogma-2.jpg`
- `baldurs-gate-3.jpg`
- `starfield.jpg`
- etc.

## Cómo referenciar las imágenes en el código

Las imágenes en esta carpeta se pueden referenciar desde la raíz del proyecto usando:

```typescript
// En lugar de:
image: "https://i.imgur.com/uN5XyC7.jpg"

// Usa:
image: "/images/games/dragons-dogma-2.jpg"
```

**Nota:** El prefijo `/` al inicio es importante, ya que Vite sirve los archivos de `public/` desde la raíz.

