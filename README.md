# Vivero Campoverde — Landing Page

Landing page construida con [Astro](https://astro.build) y TypeScript (strict).

## Comandos

| Comando           | Acción                                   |
| :---------------- | :--------------------------------------- |
| `npm install`     | Instala dependencias                     |
| `npm run dev`     | Servidor de desarrollo en `localhost:4321` |
| `npm run build`   | Build de producción en `./dist/`         |
| `npm run preview` | Previsualiza el build                    |
| `npm run check`   | Chequeo de tipos de Astro/TypeScript     |

## Arquitectura: feature-based

Cada sección/funcionalidad de la landing vive en su propia carpeta dentro de
`src/features/`, con sus componentes, datos y tipos. Lo reutilizable va en
`src/shared/`. Las páginas solo **componen** features.

```text
src/
├── pages/              # Rutas (delgadas: solo componen features)
│   └── index.astro
├── layouts/            # Layouts de página (BaseLayout)
├── features/           # Una carpeta por funcionalidad
│   ├── hero/
│   ├── about/
│   ├── services/
│   │   ├── components/ # Componentes propios de la feature
│   │   ├── data/       # Contenido/datos estáticos
│   │   ├── types.ts
│   │   └── index.ts    # API pública de la feature
│   ├── shop/          # Tienda virtual (enlace externo)
│   ├── clients/
│   ├── location/
│   └── contact/       # WhatsApp con tema prellenado
├── shared/             # Código compartido entre features
│   ├── components/
│   │   ├── brand/      # Logo (SVG en línea, variantes color/inverse/mono)
│   │   ├── ui/         # Button, Container, Section...
│   │   └── layout/     # Header, Footer
│   ├── config/         # site.ts (nombre, nav, contacto)
│   ├── illustrations/  # Arte isométrico compartido (iso.ts)
│   ├── styles/         # global.css + tokens/ (colors, base)
│   ├── types/
│   └── utils/
└── assets/             # Imágenes procesadas por Astro
```

### Reglas

1. Una feature **no importa** de otra feature. Si algo se comparte, se mueve a `shared/`.
2. Fuera de la feature se importa solo desde su `index.ts` (`@features/services`).
3. `shared/` nunca importa de `features/`.

## Sistema de color

Paleta cálida, tranquila y elegante. Todo vive en `src/shared/styles/tokens/colors.css`.

**Regla:** los componentes usan solo tokens semánticos (`--color-*`). Nunca hex, `rgb()` ni la paleta base directamente.
Para cambiar un color en todo el sitio se modifica un solo lugar.

### Paleta base

| Familia | Uso | Tono clave |
| :-- | :-- | :-- |
| `--forest-50…950` | Marca, verdes del campo | `--forest-600` `#2f5d34` |
| `--sand-50…900` | Fondos cálidos, crema y arena | `--sand-100` `#f4f1ea` |
| `--ink-50…900` | Texto, neutros verdosos | `--ink-900` `#14201a` |
| `--clay-50…900` | Acento terracota (detalles, CTA secundarios) | `--clay-500` `#b8693f` |
| `--wheat-100…700` | Acento trigo (avisos, destacados) | `--wheat-500` `#c79c4a` |

### Tokens semánticos

| Token | Valor | Para qué |
| :-- | :-- | :-- |
| `--color-bg` | sand-100 | Fondo general |
| `--color-bg-elevated` | sand-50 | Tarjetas, modales |
| `--color-surface` | sand-200 | Secciones alternas |
| `--color-surface-strong` | sand-300 | Separadores, hover de superficies |
| `--color-bg-inverse` | forest-800 | Secciones oscuras, footer |
| `--color-text` | ink-900 | Texto principal |
| `--color-text-muted` | ink-500 | Texto secundario |
| `--color-text-subtle` | ink-400 | Notas, placeholders |
| `--color-text-inverse` | sand-100 | Texto sobre fondos oscuros |
| `--color-text-accent` | forest-600 | Eyebrows, enlaces destacados |
| `--color-primary` / `-hover` / `-strong` / `-soft` | forest 600 / 700 / 800 / 100 | Botones y elementos de marca |
| `--color-accent` / `-hover` / `-soft` | clay 500 / 600 / 100 | Acento cálido |
| `--color-border` / `-strong` / `-inverse` | ink 8% / 18%, sand 20% | Bordes |
| `--color-overlay` | forest-950 | Degradados sobre fotos |
| `--color-on-media` | white | Texto sobre fotos |
| `--color-success` / `-warning` / `-error` / `-focus` | forest-500 / wheat-700 / clay-700 / clay-400 | Estados y foco |

### Contraste

- `--color-text` y `--color-text-muted` sobre `--color-bg` cumplen WCAG AA para texto normal.
- `--color-accent` (clay-500) solo para texto grande, íconos o fondos; para texto pequeño usar `--color-accent-hover` (clay-600).

Ejemplo:

```css
.card {
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  color: var(--color-text);
}
```

### Alias de importación

`@/*`, `@features/*`, `@shared/*`, `@layouts/*`, `@assets/*` (ver `tsconfig.json`).

## Diseño

`design/logo/` guarda la identidad visual:

- `final/`: logo en todas sus versiones (SVG), iconos web en `final/export/`, maquetas y `GUIA-DE-USO.md`.
- `exploracion/`: rondas de conceptos descartados, como referencia.

En la web el logo se usa con `<Logo />` (`src/shared/components/brand/`), que toma los colores de los tokens `--color-logo-*`.
