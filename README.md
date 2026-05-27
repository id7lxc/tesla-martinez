# Talleres y Refaccionaria Tesla Martínez

> "Todo lo que necesita tu auto, en un solo lugar"

Sitio web profesional dark mode premium para taller automotriz con 3 sucursales en San Cristóbal de las Casas, Chiapas.

---

## Estructura del Proyecto

```
tesla-martinez-pro/
│
├── index.html                  ← Página principal
├── .gitignore
├── README.md
│
├── assets/
│   ├── images/
│   │   ├── hero/               ← Imagen(es) del hero
│   │   ├── servicios/          ← Fotos de cada servicio
│   │   ├── sucursales/         ← Fotos de cada taller
│   │   └── galeria/            ← Galería general
│   ├── icons/                  ← SVGs e íconos
│   └── fonts/                  ← Tipografías locales (si aplica)
│
├── styles/
│   ├── main.css                ← Importa todo (punto de entrada CSS)
│   ├── variables.css           ← Design system: colores, tipografía, espaciados
│   ├── base.css                ← Reset, global, utilidades
│   ├── components/
│   │   ├── navbar.css
│   │   ├── buttons.css
│   │   ├── cards.css
│   │   └── forms.css
│   └── sections/
│       ├── hero.css
│       ├── servicios.css
│       ├── sucursales.css
│       ├── contacto.css
│       └── footer.css
│
├── scripts/
│   ├── main.js                 ← Punto de entrada JS (importa módulos)
│   ├── modules/
│   │   ├── navbar.js           ← Scroll effect + hamburger
│   │   ├── animations.js       ← Reveal on scroll + smooth scroll
│   │   ├── counters.js         ← Contadores animados
│   │   └── form.js             ← Formulario → WhatsApp
│   └── utils/
│       └── helpers.js          ← Funciones utilitarias
│
├── data/
│   ├── negocio.json            ← Info general del negocio
│   ├── servicios.json          ← Los 8 servicios
│   ├── sucursales.json         ← Las 3 sucursales con datos
│   └── testimonios.json        ← Reseñas de clientes
│
├── components/                 ← HTML de cada sección (referencia)
│
└── docs/
    ├── branding.md             ← Colores, tipografía, identidad
    ├── tareas.md               ← Fases y pendientes
    └── ...
```

---

## Cómo continuar el desarrollo

```
Lee los archivos en /docs y continúa el desarrollo del proyecto
Talleres y Refaccionaria Tesla Martínez.
```

---

## Datos del negocio

- **WhatsApp:** 967-111-3296
- **Propietario:** Alfredo Martínez
- **Ciudad:** San Cristóbal de las Casas, Chiapas
- **Sucursales:** 3 (Tesla 1, Tesla 2, Refaccionaria)

---

## Stack técnico

- HTML5 semántico
- CSS3 con custom properties (sin framework)
- JavaScript ES Modules (sin dependencias)
- 100% estático — funciona en cualquier hosting

## Preparado para

- GitHub Pages
- Hostinger (HTML/PHP)
- Netlify
- Cualquier CDN estático
