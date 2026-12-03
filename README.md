# Campoverde — Landing Page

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
│   └── contact/
├── shared/             # Código compartido entre features
│   ├── components/
│   │   ├── ui/         # Button, Container, Section...
│   │   └── layout/     # Header, Footer
│   ├── config/         # site.ts (nombre, nav, contacto)
│   ├── styles/         # global.css + design tokens
│   ├── types/
│   └── utils/
└── assets/             # Imágenes procesadas por Astro
```

### Reglas

1. Una feature **no importa** de otra feature. Si algo se comparte, se mueve a `shared/`.
2. Fuera de la feature se importa solo desde su `index.ts` (`@features/services`).
3. `shared/` nunca importa de `features/`.

### Alias de importación

`@/*`, `@features/*`, `@shared/*`, `@layouts/*`, `@assets/*` (ver `tsconfig.json`).
