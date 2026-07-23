# SG Llantas — Landing Page

Landing page oficial de **SG Llantas**: distribuidor multimarca de llantas y baterías para carro, moto, camión y maquinaria agrícola, próximamente autopartes.

**Stack:** Next.js 14 (App Router) · TypeScript · TailwindCSS · sitio 100% estático (sin backend).

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Estructura

```
src/
  app/
    layout.tsx          # Fuentes (Oswald + Barlow Condensed), metadata SEO
    page.tsx            # Ensambla todas las secciones
    globals.css         # Paleta, animaciones fade-in, estilos del carrusel
  components/
    Header.tsx          # Barra fija con logo y botón WhatsApp
    Hero.tsx            # Video de portada + headline + CTA
    CategoryCarousel.tsx# Carrusel de categorías (carro, camioneta, deportivo, moto, agrícola, baterías)
    WhySection.tsx      # ¿Por qué SG Llantas?
    Gallery.tsx         # Catálogo destacado (6 productos)
    FinalCta.tsx        # CTA final grande de WhatsApp
    Footer.tsx          # Logo, WhatsApp, redes, copyright
    WhatsAppFloat.tsx   # Botón flotante de WhatsApp
    Reveal.tsx          # Animación fade-in al hacer scroll
  lib/
    constants.ts        # Número y URL de WhatsApp (un solo lugar para cambiarlos)
public/
  images/               # Logo + fotos generadas (Higgsfield)
  videos/hero.mp4       # Video de portada generado (Higgsfield Cinema Studio 3.0)
```

## Imágenes pendientes (Higgsfield)

Dos lugares tienen placeholders con su prompt sugerido listo para copiar/pegar:

1. **`src/components/CategoryCarousel.tsx`** — slide de *Baterías* (campo `higgsfieldPrompt`).
2. **`src/components/Gallery.tsx`** — los 6 productos del catálogo (campo `higgsfieldPrompt` de cada item).

Flujo: genera la imagen en Higgsfield con el prompt indicado → guárdala en `public/images/` con el nombre sugerido → asigna la ruta en el campo `image` del componente.

## Cambiar el número de WhatsApp

Edita únicamente [`src/lib/constants.ts`](src/lib/constants.ts) — todos los botones del sitio leen de ahí.

## Conectar a GitHub

```bash
# Crea el repo en GitHub (vacío, sin README) y luego:
git remote add origin https://github.com/TU_USUARIO/sg-llantas.git
git branch -M main
git push -u origin main
```

O con GitHub CLI:

```bash
gh repo create sg-llantas --public --source=. --push
```

## Deploy en Vercel

1. Entra a [vercel.com](https://vercel.com) e inicia sesión con tu cuenta de GitHub.
2. **Add New → Project** → importa el repo `sg-llantas`.
3. Vercel detecta Next.js automáticamente — no cambies nada y haz clic en **Deploy**.
4. En ~1 minuto tendrás la URL pública (`sg-llantas.vercel.app`).
5. (Opcional) En **Settings → Domains** conecta tu dominio propio, ej. `sgllantas.com`.

Cada `git push` a `main` re-despliega automáticamente.
