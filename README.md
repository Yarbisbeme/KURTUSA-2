# Kurt USA — Maqueta de Rediseño #2 de 3 (Concepto v3 "Prevention")

> **Vista previa en vivo (Vercel):** [https://kurtusa-2.vercel.app](https://kurtusa-2.vercel.app)  
> **Sitio web original:** [https://www.kurtusa.com/](https://www.kurtusa.com/)

Este repositorio contiene una **maqueta interactiva de rediseño UI/UX** para el sitio web **[https://www.kurtusa.com/](https://www.kurtusa.com/)** (equipamiento táctico K9, trajes y mangas de protección hechos a mano en San Antonio, TX).

**Esta es la maqueta #2 de 3 propuestas de rediseño (`KURTUSA-2`)**, basada en el concepto **v3 "Prevention"**: una propuesta visual de comercio protector de alto contraste con tipografía condensada/ancha variable, la cinta tejida negra con tipografía amarilla como elemento de marca y narrativa interactiva impulsada por scroll.

---

## Características de la maqueta

- **Hero con video en bucle:** titular animado por líneas y parallax de video y contenido al hacer scroll.
- **Banda de marca dinámica:** cinta continua con aceleración reactiva según la velocidad de scroll.
- **Impact Study (secuencia en Canvas):** sección fijada (*pinned*) que sincroniza 91 frames WebP en `<canvas>`, cronómetro, barra de progreso y estado del decoy (`Exposed` → `Contact` → `Protected`).
- **Shop by exposure:** tarjetas de nivel de riesgo según la etapa del perro.
- **Editorial Demanet:** composición fotográfica con parallax y listado de trajes.
- **Catálogo filtrable con GSAP Flip:** filtros por etapa (`All`, `Puppy`, `Young dog`, `Adult`, `Handling`) con transiciones suaves de layout.
- **Sección K9 Vest (TK9S):** revelación *clip-path* a pantalla completa al entrar en el viewport.
- **Carrito lateral y notificaciones:** drawer interactivo con control de cantidades, cálculo de subtotal, menú móvil y toast de estado *(checkout deshabilitado por tratarse de una maqueta)*.

## Stack técnico

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Animaciones:** GSAP 3 (`ScrollTrigger` + `Flip`) con soporte para `prefers-reduced-motion`
- **Tipografía:** `Archivo` (eje variable `wdth`) y `JetBrains Mono` vía `next/font/google`
- **Despliegue:** Vercel ([https://kurtusa-2.vercel.app](https://kurtusa-2.vercel.app))

## Ejecutar en local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Scripts de verificación y build

```bash
npm run lint
npm run build
npm run start
```

## Estructura de assets (`public/assets/`)

- `public/assets/hero-loop.mp4` y `hero-poster.jpg` — video y póster del hero.
- `public/assets/photos/` — fotografías de campo y producto en contexto.
- `public/assets/products/` — recortes de catálogo en formato WebP.
- `public/assets/seq/` — 91 frames (`f001.webp`–`f091.webp`) para la secuencia *Impact Study*.
